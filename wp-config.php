<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'herbalclinic' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'c`Goi fA=$_YttOM4Sx[$PD^/X9uqfxrljqh&1BdXy[#z7{ELPlBMtK.t^5i4c|I' );
define( 'SECURE_AUTH_KEY',  'F`:~g&g=-%A|&Yr+t^qpPDP6%f<>.B~=#(acd|$M0}B?4Yq&:!~`]a!K_f;Vw;nl' );
define( 'LOGGED_IN_KEY',    'q<JJ>cQ`QBUT%CU?Nz1U]nd.sC%Yvok_lin0Mys%E.|[TWN7o(!uDaG>727jX=Z#' );
define( 'NONCE_KEY',        '`|c[yZaX(;nR:4rj3^RWW{XgwwoO4~>a4,FV?Vl T?r=0bB5ge#~bQ2JZByG, TX' );
define( 'AUTH_SALT',        'ab_2!+Z&Pb2(u(*u*O;A%{^Zn%{://$ C4#rr5CU`|xfuxS>FQ83p(UcqE}*Vc# ' );
define( 'SECURE_AUTH_SALT', '0qsL66ew(y,LoMp|rvuLxMy2}?LKsLuW}ome#7}d@Z4x[aosiU&odgSz%<pWD$[U' );
define( 'LOGGED_IN_SALT',   '`2iNQr[@FBlG+=0otd](.V:I9xo{iy}<?tucFuix{)o5x;d>rBMofKv~$<%ntivj' );
define( 'NONCE_SALT',       'XYF`voXI}S&cdHK4F))h@i`qpjrIY7HNSTCI,^_j/bwQ14dIzbXGkDWw|ltia~y{' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
