/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
//  Deletes ALL existing entries
  await knex('usersticket').del();
  await knex('events').del();
  await knex('holds').del();
  await knex('bookings').del();

  await knex('usersticket').insert([
    {name: 'Rani'},
    {name: 'April'},
    {name: 'Vikram'}
  ]);
  await knex('events').insert([
    {name: 'event1', seats: 'A1, A2, B5', price: 1000},

    {name: 'event2', seats: 'A3, A5, B6', price: 1000},

    {name: 'event3', seats: 'A10, A9, B10', price: 1000},
  ]);

  // await knex('holds').insert([
  //   {event_id: 1, user_id:1, seat_codes: 'A1', expires_at: 0, status: 'active'},
  //   {event_id: 1, user_id:2, seat_codes: 'A2', expires_at: 0, status: 'active'},
  //   {event_id: 1, user_id:3, seat_codes: 'B5', expires_at: 0, status: 'active'},

  //   {event_id: 2, user_id:2, seat_codes: 'A3', expires_at: 0, status: 'active'},
  //   {event_id: 2, user_id:2, seat_codes: 'A5', expires_at: 0, status: 'active'},
  //   {event_id: 2, user_id:3, seat_codes: 'B6', expires_at: 0, status: 'active'},

  //   {event_id: 3, user_id:3, seat_codes: 'A10', expires_at: 0, status: 'active'},
  //   {event_id: 3, user_id:3, seat_codes: 'A9', expires_at: 0, status: 'active'},
  //   {event_id: 3, user_id:3, seat_codes: 'B10', expires_at: 0, status: 'active'}
  // ]);

  
  // await knex('bookings').insert([
  //   {event_id: 1, user_id:1, seat_codes: 'A1', total: 0},
  //   {event_id: 1, user_id:2, seat_codes: 'A2', total: 0},
  //   {event_id: 1, user_id:3, seat_codes: 'B5', total: 0},

  //   {event_id: 2, user_id:2, seat_codes: 'A3', total: 0},
  //   {event_id: 2, user_id:2, seat_codes: 'A5', total: 0},
  //   {event_id: 2, user_id:3, seat_codes: 'B6', total: 0},

  //   {event_id: 3, user_id:3, seat_codes: 'A10', total: 0},
  //   {event_id: 3, user_id:3, seat_codes: 'A9', total: 0},
  //   {event_id: 3, user_id:3, seat_codes: 'B10', total: 0}
  // ]);

};
