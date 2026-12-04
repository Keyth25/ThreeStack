<?php

declare(strict_types=1);

/**
 * Data access for the shop. Reads from MySQL when available and falls back
 * to the bundled JSON seed so the API always answers. Writes go to the DB
 * when possible, otherwise to JSONL files under backend/storage/.
 */
final class ShopRepository
{
    public function __construct(
        private readonly ?PDO $pdo,
        private readonly array $config,
    ) {}

    /** @return array<int, array<string, mixed>> */
    public function products(array $filters = []): array
    {
        $rows = $this->pdo ? $this->productsFromDb($filters) : $this->productsFromSeed($filters);

        $limit = isset($filters['limit']) ? max(1, (int) $filters['limit']) : 0;
        if ($limit > 0) {
            $rows = array_slice($rows, 0, $limit);
        }

        return array_values($rows);
    }

    public function product(int $id): ?array
    {
        foreach ($this->products() as $p) {
            if ((int) $p['id'] === $id) {
                return $p;
            }
        }
        return null;
    }

    /** @return array<int, array<string, mixed>> */
    public function categories(): array
    {
        if ($this->pdo) {
            $rows = $this->pdo
                ->query('SELECT slug, name, tagline, image FROM categories ORDER BY position')
                ->fetchAll();
        } else {
            $seed = $this->seedData();
            $rows = array_map(
                fn ($c) => [
                    'slug'    => $c['slug'],
                    'name'    => $c['name'],
                    'tagline' => $c['tagline'] ?? null,
                    'image'   => $c['image'] ?? null,
                ],
                $seed['categories'] ?? []
            );
        }

        $counts = array_count_values(
            array_map(fn ($p) => $p['category'], $this->products())
        );
        foreach ($rows as &$row) {
            $row['product_count'] = $counts[$row['slug']] ?? 0;
        }

        return $rows;
    }

    public function addSubscriber(string $email): bool
    {
        if ($this->pdo) {
            $stmt = $this->pdo->prepare(
                'INSERT IGNORE INTO newsletter_subscribers (email) VALUES (:email)'
            );
            return $stmt->execute([':email' => $email]);
        }

        return $this->appendLine('newsletter.jsonl', ['email' => $email]);
    }

    public function addMessage(string $name, string $email, string $message): bool
    {
        if ($this->pdo) {
            $stmt = $this->pdo->prepare(
                'INSERT INTO contact_messages (name, email, message) VALUES (:name, :email, :message)'
            );
            return $stmt->execute([':name' => $name, ':email' => $email, ':message' => $message]);
        }

        return $this->appendLine('contact.jsonl', [
            'name' => $name, 'email' => $email, 'message' => $message,
        ]);
    }

    public function usingDatabase(): bool
    {
        return $this->pdo !== null;
    }

    // ---------------------------------------------------------------------

    private function productsFromDb(array $filters): array
    {
        $where = [];
        $params = [];

        if (!empty($filters['category'])) {
            $where[] = 'category = :category';
            $params[':category'] = $filters['category'];
        }
        if (!empty($filters['tag'])) {
            $where[] = 'badge = :tag';
            $params[':tag'] = $filters['tag'];
        }
        if (!empty($filters['q'])) {
            $where[] = '(name LIKE :q OR description LIKE :q)';
            $params[':q'] = '%' . $filters['q'] . '%';
        }

        $sql = 'SELECT id, slug, name, category, price, compare_price, image, badge, rating, colors, description
                FROM products'
            . ($where ? ' WHERE ' . implode(' AND ', $where) : '')
            . ' ORDER BY created_at DESC, id DESC';

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);

        return array_map([$this, 'mapProduct'], $stmt->fetchAll());
    }

    private function productsFromSeed(array $filters): array
    {
        $seed = $this->seedData();
        $rows = array_map([$this, 'mapProduct'], $seed['products'] ?? []);

        return array_values(array_filter($rows, function ($p) use ($filters) {
            if (!empty($filters['category']) && $p['category'] !== $filters['category']) {
                return false;
            }
            if (!empty($filters['tag']) && $p['badge'] !== $filters['tag']) {
                return false;
            }
            if (!empty($filters['q'])) {
                $hay = mb_strtolower(($p['name'] ?? '') . ' ' . ($p['description'] ?? ''));
                if (!str_contains($hay, mb_strtolower((string) $filters['q']))) {
                    return false;
                }
            }
            return true;
        }));
    }

    private function mapProduct(array $row): array
    {
        $row['id'] = isset($row['id']) ? (int) $row['id'] : null;
        $row['price'] = (float) $row['price'];
        $row['compare_price'] = isset($row['compare_price']) && $row['compare_price'] !== null
            ? (float) $row['compare_price']
            : null;
        $row['rating'] = (float) ($row['rating'] ?? 0);
        $row['colors'] = is_string($row['colors'] ?? null)
            ? (json_decode($row['colors'], true) ?: [])
            : ($row['colors'] ?? []);
        return $row;
    }

    private function seedData(): array
    {
        static $cache = null;
        if ($cache === null) {
            $file = $this->config['paths']['seed'];
            $cache = is_file($file)
                ? (json_decode((string) file_get_contents($file), true) ?: [])
                : [];
        }
        return $cache;
    }

    private function appendLine(string $file, array $payload): bool
    {
        $dir = $this->config['paths']['storage'];
        if (!is_dir($dir)) {
            mkdir($dir, 0775, true);
        }
        $payload['created_at'] = date('c');
        return file_put_contents(
            $dir . '/' . $file,
            json_encode($payload) . PHP_EOL,
            FILE_APPEND | LOCK_EX
        ) !== false;
    }
}
