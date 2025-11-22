const request = require("supertest");
const user = require("../app");

describe("Routes API", () => {
  test("should return user data", async () => {
    const res = await request(user).get("/getUser");
    expect(res.statusCode).toBe(200);                 // status check
    expect(res.body).toEqual({ id: 1, name: "Pawan" }); // body check
  });
  test('GET /getUser/:id should return user JSON',async()=>{
     const res = await request(user).get("/getUser/2");
       expect(res.statusCode).toBe(200);
       expect(res.body).toEqual({id: 2, name: "Pawanreddy" });
  })
 test('POST /add/ should return user JSON',async()=>{
    const payload = {
      userName: 'Pawan',
      userGender: 'M',
      userEmail: 'pawan@example.com',
      userPhone: '9999999999'
    };

       const res = await request(user)
       .post("/add")
       .payload(payload)
       .set('Accept', 'application/json')
       
       expect(res.statusCode).toBe(200);
       expect(res.body).toEqual({id: 2, name: "Pawanreddy" });
  }) 
});