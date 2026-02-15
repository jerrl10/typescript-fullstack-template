CREATE TABLE IF NOT EXISTS "auction" (
  "id"        int auto_increment primary key,
  "createdAt" datetime default now(),
  "updatedAt" datetime default null ON UPDATE now(),
  "enabled"   bit default 1,
  "title"     varchar(256) not null,
  "userId"    int not null
);

CREATE INDEX IF NOT EXISTS "ix_auction_userId" ON "auction" ("userId");

CREATE TABLE IF NOT EXISTS "bankid" (
  "id"        int auto_increment primary key,
  "createdAt" datetime default now(),
  "updatedAt" datetime default null ON UPDATE now(),
  "token"     varchar(64) not null,
  "ssn"       varchar(16) not null,
  "name"      varchar(64) not null,
  "ip"        varchar(64) not null,
  "userId"    int
);

CREATE TABLE IF NOT EXISTS "collection" (
  "id"          int auto_increment primary key,
  "createdAt"   datetime default now(),
  "updatedAt"   datetime default null ON UPDATE now(),
  "enabled"     bit default 1,
  "type"        enum('PRIVATE', 'PUBLIC', 'STORE') not null default 'PUBLIC',
  "title"       varchar(256) not null,
  "description" varchar(2048),
  "userId"      int not null
);

CREATE INDEX IF NOT EXISTS "ix_collection_userId" ON "collection" ("userId");

CREATE TABLE IF NOT EXISTS "collectionItem" (
  "id"           int auto_increment primary key,
  "createdAt"    datetime default now(),
  "updatedAt"    datetime default null ON UPDATE now(),
  "enabled"      bit default 1,
  "identifier"   varchar(64) not null,
  "qty"          int not null default 1,
  "collectionId" int not null
);

CREATE INDEX IF NOT EXISTS "ix_collectionItem_collectionId" ON "collectionItem" ("collectionId");

CREATE TABLE IF NOT EXISTS "login" (
  "id"        int auto_increment primary key,
  "createdAt" datetime default now(),
  "updatedAt" datetime default null ON UPDATE now(),
  "success"   bit not null,
  "textInput" varchar(64) not null,
  "ip"        varchar(64) not null,
  "userAgent" varchar(256),
  "userId"    int
);

CREATE INDEX IF NOT EXISTS "ix_login_userId" ON "login" ("userId");

CREATE TABLE IF NOT EXISTS "order" (
  "id"          int auto_increment primary key,
  "createdAt"   datetime default now(),
  "updatedAt"   datetime default null ON UPDATE now(),
  "enabled"     bit default 1,
  "orderStatus" enum('PENDING', 'PAYMENT_RECEIVED', 'FULFILLED', 'CANCELLED', 'REFUNDED', 'ERROR') not null default 'PENDING',
  "name"        varchar(64) not null,
  "email"       varchar(64) not null,
  "phone"       varchar(64),
  "address"     varchar(64) not null,
  "postalCode"  varchar(64) not null,
  "city"        varchar(64) not null,
  "country"     varchar(2) not null default 'SE',
  "userId"      int
);

CREATE INDEX IF NOT EXISTS "ix_order_userId" ON "order" ("userId");

CREATE TABLE IF NOT EXISTS "orderItem" (
  "id"           int auto_increment primary key,
  "createdAt"    datetime default now(),
  "updatedAt"    datetime default null ON UPDATE now(),
  "enabled"      bit default 1,
  "sku"          varchar(128) not null,
  "name"         varchar(256) not null,
  "price"        decimal(8, 2),
  "regularPrice" decimal(8, 2),
  "vatRate"      decimal(8, 2) default 25,
  "currency"     varchar(16) not null default 'SEK',
  "qty"          int not null,
  "productId"    int not null,
  "orderId"      int not null
);

CREATE INDEX IF NOT EXISTS "ix_orderItem_orderId" ON "orderItem" ("orderId");

CREATE TABLE IF NOT EXISTS "product" (
  "id"           int auto_increment primary key,
  "createdAt"    datetime default now(),
  "updatedAt"    datetime default null ON UPDATE now(),
  "enabled"      bit default 1,
  "available"    bit default 1,
  "sku"          varchar(128) not null,
  "name"         varchar(256) not null,
  "description"  text,
  "price"        decimal(8, 2),
  "regularPrice" decimal(8, 2),
  "vatRate"      decimal(8, 2) default 25,
  "currency"     varchar(16) not null default 'SEK',
  "images"       json
);

CREATE TABLE IF NOT EXISTS "productCategory" (
  "id"               int auto_increment primary key,
  "createdAt"        datetime default now(),
  "updatedAt"        datetime default null ON UPDATE now(),
  "enabled"          bit default 1,
  "name"             varchar(128) not null,
  "parentCategoryId" int
);

CREATE TABLE IF NOT EXISTS "session" (
  "id"        int auto_increment primary key,
  "createdAt" datetime default now(),
  "updatedAt" datetime default null ON UPDATE now(),
  "enabled"   bit default 1,
  "token"     varchar(32) not null,
  "userId"    int
);

CREATE INDEX IF NOT EXISTS "ix_session_token" ON "session" ("token");

CREATE TABLE IF NOT EXISTS "user" (
  "id"         int auto_increment primary key,
  "createdAt"  datetime default now(),
  "updatedAt"  datetime default null ON UPDATE now(),
  "enabled"    bit default 1,
  "verified"   bit default 0,
  "ssn"        varchar(16),
  "name"       varchar(64) not null,
  "email"      varchar(64) not null,
  "password"   varchar(64) not null,
  "phone"      varchar(64),
  "address"    varchar(64),
  "postalCode" varchar(64),
  "city"       varchar(64),
  "country"    varchar(2) not null default 'SE',
  "claims"     json,
  "onboarding" bit default 0
);

ALTER TABLE "user" ADD IF NOT EXISTS "claims" json AFTER "country";

CREATE UNIQUE INDEX IF NOT EXISTS "ix_user_name" ON "user" ("name");
CREATE UNIQUE INDEX IF NOT EXISTS "ix_user_ssn" ON "user" ("ssn");
CREATE UNIQUE INDEX IF NOT EXISTS "ix_user_email" ON "user" ("email");
