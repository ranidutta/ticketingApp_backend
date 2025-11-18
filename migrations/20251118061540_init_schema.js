/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema
     .createTable("usersticket", (table) => {
      table.bigIncrements("id");
      table.string("name", 120).notNullable();
    })
    .createTable("events", (table) => {
      table.bigIncrements("id").unsigned();
      table.string("name", 120).notNullable();
      table.timestamp("date").defaultTo(knex.fn.now());
      table.string("seats", 120).notNullable();
      table.bigInteger("price").notNullable();
      
    })
    .createTable("holds", (table) => {
      table.bigIncrements("id");
      table.bigInteger("event_id").unsigned().notNullable();
      table.bigInteger("user_id").unsigned().notNullable();
      table
        .foreign("event_id")
        .references("events.id")
        .onDelete("CASCADE")
        .onUpdate("CASCADE");
        table
        .foreign("user_id")
        .references("usersticket.id")
        .onDelete("CASCADE")
        .onUpdate("CASCADE");
      table.string("seat_codes", 190).notNullable();
      table.string("expires_at", 190).notNullable();
      table.string("status", 50).notNullable();
     
    })
    .createTable("bookings", (table) => {
      table.bigIncrements("id");
        table.bigInteger("event_id").unsigned().notNullable();
        table.bigInteger("user_id").unsigned().notNullable();
        table
        .foreign("event_id")
        .references("events.id")
        .onDelete("CASCADE")
        .onUpdate("CASCADE");
        table
        .foreign("user_id")
        .references("usersticket.id")
        .onDelete("CASCADE")
        .onUpdate("CASCADE");
        table.string("seat_codes", 190).notNullable();
        table.bigInteger("total").unsigned().notNullable();
      table.timestamp("created_at").defaultTo(knex.fn.now());
    });
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
//   return knex.schema
//     .dropTableIfExists("users")
//     .dropTableIfExists("events")
//     .dropTableIfExists("holds")
//     .dropTableIfExists("bookings");
};
