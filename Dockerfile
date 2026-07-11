FROM php:8.2-apache

# Install PDO and PDO MySQL extensions
RUN docker-php-ext-install pdo pdo_mysql

# Enable apache mod_rewrite
RUN a2enmod rewrite

# Copy project files into the container's document root
COPY . /var/www/html/

# Adjust permissions so the web server user (www-data) can write to the uploads directory
RUN chown -R www-data:www-data /var/www/html/assets/img/uploads

# Expose port 80
EXPOSE 80
