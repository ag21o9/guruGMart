ALTER TABLE "Item"
ALTER COLUMN "images" TYPE TEXT[] USING "images"::TEXT[];

ALTER TABLE "ProductVariant"
ALTER COLUMN "images" TYPE TEXT[] USING "images"::TEXT[];
