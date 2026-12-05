FROM php:8.2-apache

# Security headers + access rules need mod_headers/mod_rewrite.
# The conf applies them at server level so they hold even if
# .htaccess overrides are unavailable.
COPY .docker/threestack-security.conf /etc/apache2/conf-available/threestack-security.conf
RUN a2enmod headers rewrite \
    && a2enconf threestack-security

COPY . /var/www/html/

EXPOSE 80
