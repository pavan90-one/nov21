function getUser() {
  return Promise.resolve({ id: 1, name: "Pawan" });
}

module.exports = getUser;
