# TestLink 1.9.0 needs legacy PHP 5.x with the old mysql extension
FROM php:5.6-apache
RUN docker-php-ext-install mysql mysqli \
 && printf "error_reporting = E_ALL & ~E_NOTICE & ~E_DEPRECATED & ~E_STRICT & ~E_WARNING\ndisplay_errors = Off\nmax_execution_time = 120\nsession.gc_maxlifetime = 2400\ndate.timezone = America/Sao_Paulo\n" > /usr/local/etc/php/conf.d/testlink.ini
