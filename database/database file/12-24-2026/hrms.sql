-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3309
-- Generation Time: Dec 24, 2026 at 07:30 AM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.6.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hrms`
--

-- --------------------------------------------------------

--
-- Table structure for table `allowance_types`
--

CREATE TABLE `allowance_types` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `allowance_types`
--

INSERT INTO `allowance_types` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Rice Allowance', NULL, NULL, NULL),
(2, 'Transportation Allowance', NULL, NULL, NULL),
(3, 'Meal Allowance', NULL, NULL, NULL),
(4, 'De minimis Allowance', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('laravel-cache-34663035315e3081c295ff18a722012c', 'i:1;', 1798092876),
('laravel-cache-34663035315e3081c295ff18a722012c:timer', 'i:1798092876;', 1798092876),
('laravel-cache-356a192b7913b04c54574d18c28d46e6395428ab', 'i:1;', 1798083978),
('laravel-cache-356a192b7913b04c54574d18c28d46e6395428ab:timer', 'i:1798083978;', 1798083978),
('laravel-cache-86bc4e124ae913a731e8605e8c791c1d', 'i:1;', 1797992250),
('laravel-cache-86bc4e124ae913a731e8605e8c791c1d:timer', 'i:1797992250;', 1797992250),
('laravel-cache-92760e95835a1d8f7c7e09f6e9fea948', 'i:1;', 1798096254),
('laravel-cache-92760e95835a1d8f7c7e09f6e9fea948:timer', 'i:1798096254;', 1798096254),
('laravel-cache-96ff95016b1158466be20a4600a7ee1c', 'i:1;', 1797488149),
('laravel-cache-96ff95016b1158466be20a4600a7ee1c:timer', 'i:1797488149;', 1797488149),
('laravel-cache-be46dcd9b0334bef7b473da48cc06d1c', 'i:1;', 1797993028),
('laravel-cache-be46dcd9b0334bef7b473da48cc06d1c:timer', 'i:1797993028;', 1797993028),
('laravel-cache-juan.test@gmail.com|127.0.0.1', 'i:4;', 1797583764),
('laravel-cache-juan.test@gmail.com|127.0.0.1:timer', 'i:1797583764;', 1797583764);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `civil_statuses`
--

CREATE TABLE `civil_statuses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(50) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `civil_statuses`
--

INSERT INTO `civil_statuses` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Single', NULL, NULL),
(2, 'Married', NULL, NULL),
(3, 'Widowed', NULL, NULL),
(4, 'Divorced', NULL, NULL),
(5, 'Separated', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `department_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `department_name`, `description`, `status`, `created_at`, `updated_at`) VALUES
(1, 'NURSING', NULL, 'active', '2026-12-03 00:33:47', '2026-12-03 22:54:36'),
(2, 'I.T.', NULL, 'active', '2026-12-03 00:34:45', '2026-12-03 00:39:24'),
(3, 'ACCOUNTING', NULL, 'active', '2026-12-03 00:40:44', '2026-12-03 00:40:44');

-- --------------------------------------------------------

--
-- Table structure for table `divisions`
--

CREATE TABLE `divisions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `department_id` bigint(20) UNSIGNED NOT NULL,
  `division_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `divisions`
--

INSERT INTO `divisions` (`id`, `department_id`, `division_name`, `description`, `status`, `created_at`, `updated_at`) VALUES
(2, 1, 'ICU', NULL, 'active', '2026-12-03 22:56:02', '2026-12-03 22:56:02');

-- --------------------------------------------------------

--
-- Table structure for table `employees`
--

CREATE TABLE `employees` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` varchar(50) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `middle_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) NOT NULL,
  `picture` varchar(255) DEFAULT NULL,
  `gender_id` bigint(20) UNSIGNED DEFAULT NULL,
  `civil_status_id` bigint(20) UNSIGNED DEFAULT NULL,
  `nationality_id` bigint(20) UNSIGNED DEFAULT NULL,
  `religion` varchar(100) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `place_of_birth` varchar(255) DEFAULT NULL,
  `contact_number` varchar(30) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `record_status` varchar(20) NOT NULL DEFAULT 'active',
  `employee_status_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employees`
--

INSERT INTO `employees` (`id`, `employee_id`, `first_name`, `middle_name`, `last_name`, `picture`, `gender_id`, `civil_status_id`, `nationality_id`, `religion`, `date_of_birth`, `place_of_birth`, `contact_number`, `email`, `record_status`, `employee_status_id`, `created_at`, `updated_at`) VALUES
(1, 'TEST-001', 'HRMS', NULL, 'Test', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'active', 1, '2026-11-26 22:23:52', '2026-11-26 22:23:52'),
(3, 'TEST-0002', 'Test', 'Tes', 'Testing', 'employees/pWTptGq5i396MwHFsoEkNxVX6MwDKG5wKR6n9TB2.png', 2, 1, 1, NULL, '2026-11-27', 'Digos', '0999999999', NULL, 'active', 1, '2026-11-27 19:35:52', '2026-11-27 19:35:52'),
(4, '26-00001', 'James', 'Magsanay', 'Tuling', 'employees/employee_6b234a8a6d38f6.71301331.png', 1, 1, 1, 'Roman Catholic', '2000-09-09', 'Davao City', '09123456780', 'jamestuling3@gmail.com', 'active', 1, '2026-11-28 00:46:04', '2026-12-16 18:35:54'),
(5, '26-00005', 'Juan', 'Gonzales', 'Dela Cruz', 'employees/4nKJC0rmXfhIHGjy0m4UZyDdl9n8UtLISuOb2k6S.png', 1, 1, 1, NULL, '2000-07-10', 'Digos', '09236587000', 'juandelacruz@gmail.com', 'active', 1, '2026-12-01 19:02:07', '2026-12-06 23:02:29'),
(6, '26-00002', 'Lawrence', 'Causing', 'Dela Cruz', 'employees/eJeQCfw9XJjjuxq9LA2AZV2H4YF8JG5Cv5y0rF1z.png', 1, 1, 1, 'Roman Catholic', '1997-02-12', 'Digos City', '09123456789', 'lawrence@gmail.com', 'active', NULL, '2026-12-07 00:27:22', '2026-12-07 00:27:22'),
(7, '26-00003', 'John Loyd', NULL, 'Ursabia', 'employees/oSfKqlu0oe33WAOz1Prrhzhc7etVpXQdvz9d7Cl2.png', 1, 1, 1, 'Roman Catholic', '2000-06-07', 'Digos', '09321456987', 'john@gmail.com', 'active', 1, '2026-12-07 00:47:44', '2026-12-11 21:30:33');

-- --------------------------------------------------------

--
-- Table structure for table `employee_addresses`
--

CREATE TABLE `employee_addresses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `address_type` varchar(30) NOT NULL,
  `address_line` varchar(255) DEFAULT NULL,
  `barangay` varchar(100) DEFAULT NULL,
  `city_municipality` varchar(100) DEFAULT NULL,
  `province` varchar(100) DEFAULT NULL,
  `postal_code` varchar(10) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_addresses`
--

INSERT INTO `employee_addresses` (`id`, `employee_id`, `address_type`, `address_line`, `barangay`, `city_municipality`, `province`, `postal_code`, `created_at`, `updated_at`) VALUES
(1, 4, 'current', 'Purok 1', 'San Isidro', 'Hagony', 'Davao del Sur', '8006', '2026-11-28 00:46:04', '2026-12-06 23:14:58'),
(2, 4, 'permanent', 'E. Diamad Street', 'Aplaya', 'Digos City', 'Davao del Sur', '8002', '2026-11-28 00:46:04', '2026-12-06 23:33:33'),
(3, 5, 'current', 'Digos Doctors\' Hospital, Inc.', 'Kiagot', 'Digos', 'Davao del Sur', '8002', '2026-12-01 19:02:07', '2026-12-01 19:02:07'),
(4, 5, 'permanent', 'Digos Doctors\' Hospital, Inc.', 'Kiagot', 'Digos', 'Davao del Sur', '8002', '2026-12-01 19:02:07', '2026-12-01 19:02:07'),
(5, 6, 'current', 'Mabini Extension', 'Zone 3', 'Digos City', 'Davao del Sur', '8002', '2026-12-07 00:27:22', '2026-12-07 00:27:22'),
(6, 6, 'permanent', 'Mabini Extension', 'Zone 3', 'Digos City', 'Davao del Sur', '8002', '2026-12-07 00:27:22', '2026-12-07 00:27:22'),
(7, 7, 'current', 'Digos Doctors\' Hospital, Inc.', 'Kiagot', 'Digos', 'Davao del Sur', '8002', '2026-12-07 00:47:44', '2026-12-07 00:47:44'),
(8, 7, 'permanent', 'Digos Doctors\' Hospital, Inc.', 'Kiagot', 'Digos', 'Davao del Sur', '8002', '2026-12-07 00:47:44', '2026-12-07 00:47:44');

-- --------------------------------------------------------

--
-- Table structure for table `employee_allowances`
--

CREATE TABLE `employee_allowances` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_compensation_id` bigint(20) UNSIGNED NOT NULL,
  `allowance_type_id` bigint(20) UNSIGNED NOT NULL,
  `amount` decimal(12,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `employee_bank_accounts`
--

CREATE TABLE `employee_bank_accounts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `bank_name` varchar(150) DEFAULT NULL,
  `bank_account_number` text DEFAULT NULL,
  `bank_account_status` varchar(20) DEFAULT 'active',
  `is_primary` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_bank_accounts`
--

INSERT INTO `employee_bank_accounts` (`id`, `employee_id`, `bank_name`, `bank_account_number`, `bank_account_status`, `is_primary`, `created_at`, `updated_at`) VALUES
(1, 4, 'Security bank', 'eyJpdiI6Imd5L0Rwek95dngzWGNQWG5GMXo4blE9PSIsInZhbHVlIjoiazN5WWFtVUhrVTJjNFpDVVNOZWdlQT09IiwibWFjIjoiZjFiMWQ1MGE2NWFiNGUxYWU5ZjA1NWZlOWU3OTcyNzgwNTVkMWMyZGRjZTA5ZGI2MDdiOWRiYTE3ZmIyOWVkMCIsInRhZyI6IiJ9', 'active', 1, '2026-12-12 21:45:17', '2026-12-12 21:45:17');

-- --------------------------------------------------------

--
-- Table structure for table `employee_compensations`
--

CREATE TABLE `employee_compensations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_employment_id` bigint(20) UNSIGNED NOT NULL,
  `salary_type_id` bigint(20) UNSIGNED DEFAULT NULL,
  `basic_salary` decimal(12,2) NOT NULL DEFAULT 0.00,
  `tax_status_id` bigint(20) UNSIGNED DEFAULT NULL,
  `effective_from` date DEFAULT NULL,
  `effective_to` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `rice_allowance` decimal(12,2) DEFAULT NULL,
  `transpo_allowance` decimal(12,2) DEFAULT NULL,
  `meal_allowance` decimal(12,2) DEFAULT NULL,
  `de_minimis_allowance` decimal(12,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_compensations`
--

INSERT INTO `employee_compensations` (`id`, `employee_employment_id`, `salary_type_id`, `basic_salary`, `tax_status_id`, `effective_from`, `effective_to`, `created_at`, `updated_at`, `rice_allowance`, `transpo_allowance`, `meal_allowance`, `de_minimis_allowance`) VALUES
(1, 1, 1, 20000.00, 11, '2026-12-13', NULL, '2026-12-12 21:45:17', '2026-12-13 17:05:02', 75.00, 1000.00, 75.00, 500.00);

-- --------------------------------------------------------

--
-- Table structure for table `employee_emergency_contacts`
--

CREATE TABLE `employee_emergency_contacts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(150) DEFAULT NULL,
  `contact_number` varchar(30) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `relationship` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_emergency_contacts`
--

INSERT INTO `employee_emergency_contacts` (`id`, `employee_id`, `name`, `contact_number`, `address`, `relationship`, `created_at`, `updated_at`) VALUES
(1, 7, 'James Gwapo', '09912989249', 'Digos Doctors\' Hospital, Inc.', 'Friend', '2026-12-07 00:47:44', '2026-12-11 21:25:32'),
(2, 4, 'Uzumaki Naruto', '09999999999', 'Hidden Leaf', 'Ninja Friend', '2026-12-11 21:50:43', '2026-12-11 21:50:43');

-- --------------------------------------------------------

--
-- Table structure for table `employee_employments`
--

CREATE TABLE `employee_employments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `date_hired` date DEFAULT NULL,
  `date_regularization` date DEFAULT NULL,
  `separation_date` date DEFAULT NULL,
  `employment_status_id` bigint(20) UNSIGNED DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_employments`
--

INSERT INTO `employee_employments` (`id`, `employee_id`, `date_hired`, `date_regularization`, `separation_date`, `employment_status_id`, `remarks`, `created_at`, `updated_at`) VALUES
(1, 4, '2023-07-11', '2024-07-01', NULL, 2, NULL, '2026-12-11 20:11:25', '2026-12-11 20:11:25'),
(2, 7, '2026-07-01', '2027-01-12', NULL, 2, NULL, '2026-12-11 21:30:33', '2026-12-11 21:30:33');

-- --------------------------------------------------------

--
-- Table structure for table `employee_employment_assignments`
--

CREATE TABLE `employee_employment_assignments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_employment_id` bigint(20) UNSIGNED NOT NULL,
  `position_id` bigint(20) UNSIGNED DEFAULT NULL,
  `job_level_id` bigint(20) UNSIGNED DEFAULT NULL,
  `department_id` bigint(20) UNSIGNED DEFAULT NULL,
  `division_id` bigint(20) UNSIGNED DEFAULT NULL,
  `shift_schedule_id` bigint(20) UNSIGNED DEFAULT NULL,
  `effective_from` date DEFAULT NULL,
  `effective_to` date DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `immediate_supervisor` varchar(255) DEFAULT NULL,
  `work_location` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_employment_assignments`
--

INSERT INTO `employee_employment_assignments` (`id`, `employee_employment_id`, `position_id`, `job_level_id`, `department_id`, `division_id`, `shift_schedule_id`, `effective_from`, `effective_to`, `remarks`, `created_at`, `updated_at`, `immediate_supervisor`, `work_location`) VALUES
(1, 1, 4, 2, 2, NULL, 2, '2023-07-11', '2026-12-11', NULL, '2026-12-11 20:11:25', '2026-12-11 21:48:50', NULL, NULL),
(2, 2, 4, 1, 2, NULL, 2, '2026-07-01', NULL, NULL, '2026-12-11 21:30:33', '2026-12-11 21:30:33', NULL, NULL),
(3, 1, 4, 1, 2, NULL, 2, '2026-12-12', NULL, NULL, '2026-12-11 21:48:50', '2026-12-11 22:17:21', 'Monkey D. Luffy', 'Elbaf');

-- --------------------------------------------------------

--
-- Table structure for table `employee_files`
--

CREATE TABLE `employee_files` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `uploaded_by` bigint(20) UNSIGNED DEFAULT NULL,
  `document_name` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `original_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `mime_type` varchar(150) NOT NULL,
  `file_size` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_files`
--

INSERT INTO `employee_files` (`id`, `employee_id`, `uploaded_by`, `document_name`, `category`, `description`, `original_name`, `file_path`, `mime_type`, `file_size`, `created_at`, `updated_at`) VALUES
(4, 4, 1, 'Sample upload', 'Others', NULL, 'Invoice-264286.pdf', 'employee-files/4/lZexwuEG1PpkLcQAOy2pQbCzidq8oc0Yd7XMHF0v.pdf', 'application/pdf', 342858, '2026-12-13 17:04:44', '2026-12-13 17:04:44'),
(5, 4, 1, 'sample sasasa', 'Others', 'asas', 'PLDBI000000010736651_2026_11_17.PDF', 'employee-files/4/83TVdYb7AkTjEkScC488lsFPlWncyFmOVFljQMM6.pdf', 'application/pdf', 453863, '2026-12-16 21:40:11', '2026-12-16 21:40:11');

-- --------------------------------------------------------

--
-- Table structure for table `employee_government_ids`
--

CREATE TABLE `employee_government_ids` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `employee_id` bigint(20) UNSIGNED NOT NULL,
  `sss_number` text DEFAULT NULL,
  `philhealth_number` text DEFAULT NULL,
  `pagibig_number` text DEFAULT NULL,
  `tin` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_government_ids`
--

INSERT INTO `employee_government_ids` (`id`, `employee_id`, `sss_number`, `philhealth_number`, `pagibig_number`, `tin`, `created_at`, `updated_at`) VALUES
(1, 4, 'eyJpdiI6IlEySkp2S050Z1pCaXdDendtYXg4V3c9PSIsInZhbHVlIjoieEYvbVMxM1JQdjlNRTNtUTNqVktNdz09IiwibWFjIjoiN2EwOGYwNjRjOTZmM2ZlZWM3M2E2ZjRhMGQxNjQ1ODAzNDk0ZjEzYTRlOTNjYWI4ZWZmMDRkMDg4MTkxMDZlOSIsInRhZyI6IiJ9', 'eyJpdiI6IlBjeGlhQnladi8xRTVuY2xHRVF0V2c9PSIsInZhbHVlIjoicmdOWGdoY1hpQzlpT2F4Ni9hekxsUT09IiwibWFjIjoiZjA4NmU3NjE3YjZiYzYyZGMwOTAzOTNjMTM3NzUyODFmNDJkMDdkY2ZkYzVlNzQzY2RlYWQ4N2JkMWJjNGEzNiIsInRhZyI6IiJ9', 'eyJpdiI6IlcwSVc2dTRCSG1ZdEtCMHF1R1VKWkE9PSIsInZhbHVlIjoiSUZlSG9ydGd0UmVRWHljeWVKMkRZQT09IiwibWFjIjoiOTgxZjI3M2Y0YTgwYTRmYTE4MzkxNzIzYWU1NjFhMzkxOTcwODA2NmQwZWYwYWU2MzcxYWQ4MDFkY2M1YWZjYSIsInRhZyI6IiJ9', 'eyJpdiI6IkNxT2UweFJwanNxS2hNbmF1eGVIV2c9PSIsInZhbHVlIjoiNlVlWTNyS0Y4MGxsZWhxVk85bjlIdz09IiwibWFjIjoiYzYyY2VhNjEzMDEzZjY3ZGE3NDhiOTJhZmVhMTMyNmVhNzhlMmFlZDYxMGJmYTlmYTQwMzM4MDBiYjYzZmRjMSIsInRhZyI6IiJ9', '2026-12-11 23:57:27', '2026-12-12 00:16:26');

-- --------------------------------------------------------

--
-- Table structure for table `employee_statuses`
--

CREATE TABLE `employee_statuses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee_statuses`
--

INSERT INTO `employee_statuses` (`id`, `name`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Active', 'active', '2026-12-02 00:13:00', '2026-12-02 00:13:00'),
(2, 'Inactive', 'active', '2026-12-02 00:13:00', '2026-12-02 00:13:00');

-- --------------------------------------------------------

--
-- Table structure for table `employment_statuses`
--

CREATE TABLE `employment_statuses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employment_statuses`
--

INSERT INTO `employment_statuses` (`id`, `name`, `description`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Probationary', NULL, 'active', NULL, NULL),
(2, 'Regular', NULL, 'active', NULL, NULL),
(3, 'Casual', NULL, 'active', NULL, NULL),
(4, 'Contractual', NULL, 'active', NULL, NULL),
(5, 'Resigned', NULL, 'active', NULL, NULL),
(6, 'Retired', NULL, 'active', NULL, NULL),
(7, 'Terminated', NULL, 'active', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` varchar(255) NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `genders`
--

CREATE TABLE `genders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(50) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `genders`
--

INSERT INTO `genders` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Male', NULL, NULL),
(2, 'Female', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `hr_documents`
--

CREATE TABLE `hr_documents` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED DEFAULT NULL,
  `document_name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `original_name` varchar(255) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `mime_type` varchar(255) NOT NULL,
  `file_size` bigint(20) UNSIGNED NOT NULL,
  `uploaded_by` bigint(20) UNSIGNED DEFAULT NULL,
  `is_visible_to_employees` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hr_documents`
--

INSERT INTO `hr_documents` (`id`, `category_id`, `document_name`, `description`, `original_name`, `file_path`, `mime_type`, `file_size`, `uploaded_by`, `is_visible_to_employees`, `created_at`, `updated_at`) VALUES
(1, 2, 'Sample upload upload up', 'Test sample upload', 'Invoice-264286.pdf', 'hr-documents/WfmeXlm5mqWcCpU4x8JAH83fVvEqCbmF3fSHEq6V.pdf', 'application/pdf', 342858, 1, 1, '2026-12-16 18:01:08', '2026-12-16 18:01:08');

-- --------------------------------------------------------

--
-- Table structure for table `hr_document_categories`
--

CREATE TABLE `hr_document_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hr_document_categories`
--

INSERT INTO `hr_document_categories` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'HR forms', NULL, '2026-12-16 17:33:47', '2026-12-16 17:33:59'),
(2, 'Others', NULL, '2026-12-16 17:34:09', '2026-12-16 17:34:09'),
(3, 'Important', NULL, '2026-12-16 17:47:33', '2026-12-16 17:47:33');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` smallint(5) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_levels`
--

CREATE TABLE `job_levels` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `job_levels`
--

INSERT INTO `job_levels` (`id`, `name`, `description`, `status`, `created_at`, `updated_at`) VALUES
(1, 'L1 - Executive', NULL, 'active', '2026-12-03 23:20:58', '2026-12-03 23:20:58'),
(2, 'L2 - Senior Management', NULL, 'active', '2026-12-03 23:21:09', '2026-12-03 23:21:09');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_11_26_053454_add_hrms_fields_to_users_table', 2),
(5, '2026_12_02_080033_rename_sections_to_divisions', 3),
(6, '2026_12_02_081040_prepare_employment_details_fields', 4),
(7, '2026_12_04_084237_make_shift_schedule_times_nullable', 5),
(8, '2026_12_07_075915_create_employee_emergency_contacts_table', 6),
(9, '2026_12_07_080218_add_religion_to_employees_table', 7),
(10, '2026_12_12_080736_encrypt_employee_government_ids', 8),
(11, '2026_12_12_120439_update_compensation_and_bank_account_fields_in_employee_tables', 9),
(12, '2026_12_13_092322_create_employee_files_table', 10),
(13, '2026_12_14_064700_create_hr_documents_table', 11),
(14, '2026_12_14_080848_create_hr_document_categories_table', 12),
(15, '2026_12_14_081500_add_category_id_to_hr_documents_table', 12),
(16, '2026_12_24_061449_add_must_change_password_to_users_table', 13);

-- --------------------------------------------------------

--
-- Table structure for table `nationalities`
--

CREATE TABLE `nationalities` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `nationalities`
--

INSERT INTO `nationalities` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Filipino', NULL, NULL),
(2, 'Other', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `positions`
--

CREATE TABLE `positions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `position_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `positions`
--

INSERT INTO `positions` (`id`, `position_name`, `description`, `status`, `created_at`, `updated_at`) VALUES
(2, '2-D ECHO TECHNOLOGIST', NULL, 'active', '2026-12-03 23:08:44', '2026-12-03 23:08:44'),
(3, 'A/R & SUBSIDARY CLERK', NULL, 'active', '2026-12-03 23:09:06', '2026-12-03 23:09:06'),
(4, 'IT STAFF', NULL, 'active', '2026-12-11 19:46:26', '2026-12-11 19:46:26');

-- --------------------------------------------------------

--
-- Table structure for table `salary_types`
--

CREATE TABLE `salary_types` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `salary_types`
--

INSERT INTO `salary_types` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Monthly', NULL, NULL, NULL),
(2, 'Daily', NULL, NULL, '2026-12-12 01:18:06'),
(4, 'Weekly', NULL, '2026-12-12 01:18:34', '2026-12-12 01:18:34');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('TJwgwS6awDm9BzRLpEFsE1t7gX5aMlizzJQVVGLu', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36', 'eyJfdG9rZW4iOiJ1MVk0UUtmT2FLSzRrdnNwZFZEM0g3U3hqb0g2RllZcVFQQkhTT2FJIiwiX2ZsYXNoIjp7Im9sZCI6W10sIm5ldyI6W119fQ==', 1798096919);

-- --------------------------------------------------------

--
-- Table structure for table `shift_schedules`
--

CREATE TABLE `shift_schedules` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `start_time` time DEFAULT NULL,
  `end_time` time DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `shift_schedules`
--

INSERT INTO `shift_schedules` (`id`, `name`, `start_time`, `end_time`, `description`, `status`, `created_at`, `updated_at`) VALUES
(2, 'Fixed', '08:00:00', '17:00:00', NULL, 'active', '2026-12-04 00:55:34', '2026-12-11 22:17:34'),
(4, 'Day', '07:00:00', '15:00:00', NULL, 'active', '2026-12-04 01:06:44', '2026-12-04 01:06:44');

-- --------------------------------------------------------

--
-- Table structure for table `tax_statuses`
--

CREATE TABLE `tax_statuses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tax_statuses`
--

INSERT INTO `tax_statuses` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(3, 'S', NULL, '2026-12-04 23:54:20', '2026-12-04 23:54:20'),
(4, 'S1', NULL, '2026-12-04 23:54:23', '2026-12-04 23:54:23'),
(5, 'S2', NULL, '2026-12-04 23:54:27', '2026-12-04 23:54:27'),
(6, 'S3', NULL, '2026-12-04 23:54:30', '2026-12-04 23:54:30'),
(7, 'M', NULL, '2026-12-04 23:54:40', '2026-12-04 23:54:40'),
(8, 'M1', NULL, '2026-12-04 23:54:44', '2026-12-04 23:54:44'),
(9, 'M2', NULL, '2026-12-04 23:54:48', '2026-12-04 23:54:48'),
(10, 'M3', NULL, '2026-12-04 23:54:53', '2026-12-04 23:54:53'),
(11, 'H', NULL, '2026-12-04 23:55:00', '2026-12-04 23:55:00');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `must_change_password` tinyint(1) NOT NULL DEFAULT 0,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `role` varchar(30) NOT NULL DEFAULT 'employee',
  `account_status` varchar(30) NOT NULL DEFAULT 'active',
  `approved_by` bigint(20) UNSIGNED DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `rejection_reason` text DEFAULT NULL,
  `employee_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `must_change_password`, `remember_token`, `created_at`, `updated_at`, `role`, `account_status`, `approved_by`, `approved_at`, `rejection_reason`, `employee_id`) VALUES
(1, 'Super Admin', 'superadmin@gmail.com', NULL, '$2y$12$NbFoF0bIfHdNH2B5256Kie57hbY/Jf4W0tBvtjloBAS6bh9WSZZ8G', 0, NULL, '2026-11-25 22:31:03', '2026-12-23 19:45:18', 'superadmin', 'active', NULL, NULL, NULL, 4),
(9, 'Lawrence Causing Dela Cruz', 'law@gmail.com', NULL, '$2y$12$luWk1kbaqFGQCbSpHmTgEeCbt/Z91QUhbVqNDQfGp1HahXM/Jinbq', 0, NULL, '2026-12-23 23:09:28', '2026-12-23 23:21:45', 'hr_admin', 'active', 1, '2026-12-23 23:09:28', NULL, 6);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `allowance_types`
--
ALTER TABLE `allowance_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `civil_statuses`
--
ALTER TABLE `civil_statuses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `department_name` (`department_name`);

--
-- Indexes for table `divisions`
--
ALTER TABLE `divisions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_department_section` (`department_id`,`division_name`);

--
-- Indexes for table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employee_id` (`employee_id`),
  ADD KEY `fk_employees_gender` (`gender_id`),
  ADD KEY `fk_employees_civil_status` (`civil_status_id`),
  ADD KEY `fk_employees_nationality` (`nationality_id`),
  ADD KEY `idx_employee_name` (`last_name`,`first_name`),
  ADD KEY `idx_employee_status` (`record_status`),
  ADD KEY `employees_employee_status_id_foreign` (`employee_status_id`);

--
-- Indexes for table `employee_addresses`
--
ALTER TABLE `employee_addresses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_address_employee` (`employee_id`);

--
-- Indexes for table `employee_allowances`
--
ALTER TABLE `employee_allowances`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_compensation_allowance` (`employee_compensation_id`,`allowance_type_id`),
  ADD KEY `fk_allowances_type` (`allowance_type_id`);

--
-- Indexes for table `employee_bank_accounts`
--
ALTER TABLE `employee_bank_accounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_bank_employee` (`employee_id`);

--
-- Indexes for table `employee_compensations`
--
ALTER TABLE `employee_compensations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_compensation_salary_type` (`salary_type_id`),
  ADD KEY `fk_compensation_tax_status` (`tax_status_id`),
  ADD KEY `idx_compensation_employment` (`employee_employment_id`),
  ADD KEY `idx_compensation_dates` (`effective_from`,`effective_to`);

--
-- Indexes for table `employee_emergency_contacts`
--
ALTER TABLE `employee_emergency_contacts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `employee_emergency_contacts_employee_id_foreign` (`employee_id`);

--
-- Indexes for table `employee_employments`
--
ALTER TABLE `employee_employments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_employment_employee` (`employee_id`),
  ADD KEY `idx_employment_status` (`employment_status_id`);

--
-- Indexes for table `employee_employment_assignments`
--
ALTER TABLE `employee_employment_assignments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_assignments_shift` (`shift_schedule_id`),
  ADD KEY `idx_assignment_employment` (`employee_employment_id`),
  ADD KEY `idx_assignment_department` (`department_id`),
  ADD KEY `idx_assignment_dates` (`effective_from`,`effective_to`),
  ADD KEY `employee_assignments_position_fk` (`position_id`),
  ADD KEY `fk_assignments_division` (`division_id`),
  ADD KEY `employee_employment_assignments_job_level_id_foreign` (`job_level_id`);

--
-- Indexes for table `employee_files`
--
ALTER TABLE `employee_files`
  ADD PRIMARY KEY (`id`),
  ADD KEY `employee_files_uploaded_by_foreign` (`uploaded_by`),
  ADD KEY `employee_files_employee_id_category_index` (`employee_id`,`category`);

--
-- Indexes for table `employee_government_ids`
--
ALTER TABLE `employee_government_ids`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employee_id` (`employee_id`);

--
-- Indexes for table `employee_statuses`
--
ALTER TABLE `employee_statuses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employee_statuses_name_unique` (`name`);

--
-- Indexes for table `employment_statuses`
--
ALTER TABLE `employment_statuses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `genders`
--
ALTER TABLE `genders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `hr_documents`
--
ALTER TABLE `hr_documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `hr_documents_uploaded_by_foreign` (`uploaded_by`),
  ADD KEY `hr_documents_is_visible_to_employees_index` (`is_visible_to_employees`),
  ADD KEY `hr_documents_category_id_foreign` (`category_id`);

--
-- Indexes for table `hr_document_categories`
--
ALTER TABLE `hr_document_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `hr_document_categories_name_unique` (`name`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `job_levels`
--
ALTER TABLE `job_levels`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `job_levels_name_unique` (`name`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `nationalities`
--
ALTER TABLE `nationalities`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `positions`
--
ALTER TABLE `positions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `position_name` (`position_name`);

--
-- Indexes for table `salary_types`
--
ALTER TABLE `salary_types`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `shift_schedules`
--
ALTER TABLE `shift_schedules`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `tax_statuses`
--
ALTER TABLE `tax_statuses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD UNIQUE KEY `employee_id` (`employee_id`),
  ADD KEY `users_approved_by_foreign` (`approved_by`),
  ADD KEY `users_role_index` (`role`),
  ADD KEY `users_account_status_index` (`account_status`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `allowance_types`
--
ALTER TABLE `allowance_types`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `civil_statuses`
--
ALTER TABLE `civil_statuses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `divisions`
--
ALTER TABLE `divisions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employees`
--
ALTER TABLE `employees`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `employee_addresses`
--
ALTER TABLE `employee_addresses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `employee_allowances`
--
ALTER TABLE `employee_allowances`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `employee_bank_accounts`
--
ALTER TABLE `employee_bank_accounts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `employee_compensations`
--
ALTER TABLE `employee_compensations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `employee_emergency_contacts`
--
ALTER TABLE `employee_emergency_contacts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employee_employments`
--
ALTER TABLE `employee_employments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employee_employment_assignments`
--
ALTER TABLE `employee_employment_assignments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `employee_files`
--
ALTER TABLE `employee_files`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `employee_government_ids`
--
ALTER TABLE `employee_government_ids`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `employee_statuses`
--
ALTER TABLE `employee_statuses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `employment_statuses`
--
ALTER TABLE `employment_statuses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `genders`
--
ALTER TABLE `genders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `hr_documents`
--
ALTER TABLE `hr_documents`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `hr_document_categories`
--
ALTER TABLE `hr_document_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `job_levels`
--
ALTER TABLE `job_levels`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `nationalities`
--
ALTER TABLE `nationalities`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `positions`
--
ALTER TABLE `positions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `salary_types`
--
ALTER TABLE `salary_types`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `shift_schedules`
--
ALTER TABLE `shift_schedules`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `tax_statuses`
--
ALTER TABLE `tax_statuses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `divisions`
--
ALTER TABLE `divisions`
  ADD CONSTRAINT `fk_divisions_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`);

--
-- Constraints for table `employees`
--
ALTER TABLE `employees`
  ADD CONSTRAINT `employees_employee_status_id_foreign` FOREIGN KEY (`employee_status_id`) REFERENCES `employee_statuses` (`id`),
  ADD CONSTRAINT `fk_employees_civil_status` FOREIGN KEY (`civil_status_id`) REFERENCES `civil_statuses` (`id`),
  ADD CONSTRAINT `fk_employees_gender` FOREIGN KEY (`gender_id`) REFERENCES `genders` (`id`),
  ADD CONSTRAINT `fk_employees_nationality` FOREIGN KEY (`nationality_id`) REFERENCES `nationalities` (`id`);

--
-- Constraints for table `employee_addresses`
--
ALTER TABLE `employee_addresses`
  ADD CONSTRAINT `fk_addresses_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `employee_allowances`
--
ALTER TABLE `employee_allowances`
  ADD CONSTRAINT `fk_allowances_compensation` FOREIGN KEY (`employee_compensation_id`) REFERENCES `employee_compensations` (`id`),
  ADD CONSTRAINT `fk_allowances_type` FOREIGN KEY (`allowance_type_id`) REFERENCES `allowance_types` (`id`);

--
-- Constraints for table `employee_bank_accounts`
--
ALTER TABLE `employee_bank_accounts`
  ADD CONSTRAINT `fk_bank_accounts_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `employee_compensations`
--
ALTER TABLE `employee_compensations`
  ADD CONSTRAINT `fk_compensation_employment` FOREIGN KEY (`employee_employment_id`) REFERENCES `employee_employments` (`id`),
  ADD CONSTRAINT `fk_compensation_salary_type` FOREIGN KEY (`salary_type_id`) REFERENCES `salary_types` (`id`),
  ADD CONSTRAINT `fk_compensation_tax_status` FOREIGN KEY (`tax_status_id`) REFERENCES `tax_statuses` (`id`);

--
-- Constraints for table `employee_emergency_contacts`
--
ALTER TABLE `employee_emergency_contacts`
  ADD CONSTRAINT `employee_emergency_contacts_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `employee_employments`
--
ALTER TABLE `employee_employments`
  ADD CONSTRAINT `fk_employments_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`),
  ADD CONSTRAINT `fk_employments_status` FOREIGN KEY (`employment_status_id`) REFERENCES `employment_statuses` (`id`);

--
-- Constraints for table `employee_employment_assignments`
--
ALTER TABLE `employee_employment_assignments`
  ADD CONSTRAINT `employee_assignments_position_fk` FOREIGN KEY (`position_id`) REFERENCES `positions` (`id`),
  ADD CONSTRAINT `employee_employment_assignments_job_level_id_foreign` FOREIGN KEY (`job_level_id`) REFERENCES `job_levels` (`id`),
  ADD CONSTRAINT `fk_assignments_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `fk_assignments_division` FOREIGN KEY (`division_id`) REFERENCES `divisions` (`id`),
  ADD CONSTRAINT `fk_assignments_employment` FOREIGN KEY (`employee_employment_id`) REFERENCES `employee_employments` (`id`),
  ADD CONSTRAINT `fk_assignments_shift` FOREIGN KEY (`shift_schedule_id`) REFERENCES `shift_schedules` (`id`);

--
-- Constraints for table `employee_files`
--
ALTER TABLE `employee_files`
  ADD CONSTRAINT `employee_files_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `employee_files_uploaded_by_foreign` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `employee_government_ids`
--
ALTER TABLE `employee_government_ids`
  ADD CONSTRAINT `fk_government_ids_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `hr_documents`
--
ALTER TABLE `hr_documents`
  ADD CONSTRAINT `hr_documents_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `hr_document_categories` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `hr_documents_uploaded_by_foreign` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `fk_users_employee` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`),
  ADD CONSTRAINT `users_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `users_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
