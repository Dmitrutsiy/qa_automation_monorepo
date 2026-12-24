import mysql from "mysql2/promise";
import { createDbConnection } from "./db/db-client";
import { TEST_RECIPE_TITLE_PREFIX } from "./tests/helpers/unique-data";
const TEST_RECIPE_TITLE_PREFIXES = [
  TEST_RECIPE_TITLE_PREFIX,
  "Борщ",
  "Duck",
  "Favorite",
  "Тестовый рецепт",
  "Recipe",
];
export default async function globalSetup(): Promise<void> {
  const connection = await createDbConnection();
  const titlePrefixConditions = TEST_RECIPE_TITLE_PREFIXES
    .map(() => "title like concat(?, '%')")
    .join(" or ");
  const [result] = await connection.execute<mysql.ResultSetHeader>(
    `delete from recipes where ${titlePrefixConditions}`,
    TEST_RECIPE_TITLE_PREFIXES,
  );
  console.log(
    `[global-setup], убрано тестовых рецептов ${result.affectedRows}`,
  );
  await connection.end();
}
