<?php

declare(strict_types=1);

/**
 * PDO factory with zero-config behaviour for XAMPP:
 *  - connects to MySQL with the configured credentials
 *  - optionally creates the database + schema + seed data on first use
 *  - returns null when MySQL is unreachable so callers can fall back to
 *    the bundled JSON seed data (keeps the site working without a DB)
 */
final class Database
{
    private static ?PDO $pdo = null;
    private static bool $tried = false;

    public static function pdo(array $config): ?PDO
    {
        if (self::$tried) {
            return self::$pdo;
        }
        self::$tried = true;

        $db = $config['db'];

        try {
            $pdo = new PDO(
                sprintf('mysql:host=%s;port=%d;charset=utf8mb4', $db['host'], $db['port']),
                $db['user'],
                $db['pass'],
                [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_TIMEOUT            => 3,
                ]
            );

            $pdo->exec(
                sprintf(
                    'CREATE DATABASE IF NOT EXISTS `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
                    str_replace('`', '', $db['name'])
                )
            );
            $pdo->exec(sprintf('USE `%s`', str_replace('`', '', $db['name'])));

            if (!empty($db['auto_setup'])) {
                self::ensureSchema($pdo, $config);
            }

            self::$pdo = $pdo;
        } catch (Throwable $e) {
            self::$pdo = null;
        }

        return self::$pdo;
    }

    /** Run schema.sql and seed rows when the products table is missing. */
    private static function ensureSchema(PDO $pdo, array $config): void
    {
        $exists = $pdo->query("SHOW TABLES LIKE 'products'")->fetch();
        if ($exists) {
            return;
        }

        $schemaFile = $config['paths']['schema'];
        if (is_file($schemaFile)) {
            $pdo->exec((string) file_get_contents($schemaFile));
        }

        $seedFile = $config['paths']['seed'];
        if (is_file($seedFile)) {
            $seed = json_decode((string) file_get_contents($seedFile), true);
            self::seed($pdo, is_array($seed) ? $seed : []);
        }
    }

    private static function seed(PDO $pdo, array $seed): void
    {
        $catStmt = $pdo->prepare(
            'INSERT IGNORE INTO categories (slug, name, tagline, image, position)
             VALUES (:slug, :name, :tagline, :image, :position)'
        );
        foreach (($seed['categories'] ?? []) as $i => $c) {
            $catStmt->execute([
                ':slug'     => $c['slug'],
                ':name'     => $c['name'],
                ':tagline'  => $c['tagline'] ?? null,
                ':image'    => $c['image'] ?? null,
                ':position' => $i,
            ]);
        }

        $prodStmt = $pdo->prepare(
            'INSERT IGNORE INTO products
                (slug, name, category, price, compare_price, image, badge, rating, colors, description)
             VALUES
                (:slug, :name, :category, :price, :compare_price, :image, :badge, :rating, :colors, :description)'
        );
        foreach (($seed['products'] ?? []) as $p) {
            $prodStmt->execute([
                ':slug'          => $p['slug'],
                ':name'          => $p['name'],
                ':category'      => $p['category'],
                ':price'         => $p['price'],
                ':compare_price' => $p['compare_price'] ?? null,
                ':image'         => $p['image'] ?? null,
                ':badge'         => $p['badge'] ?? null,
                ':rating'        => $p['rating'] ?? 4.5,
                ':colors'        => json_encode($p['colors'] ?? []),
                ':description'   => $p['description'] ?? null,
            ]);
        }
    }
}
