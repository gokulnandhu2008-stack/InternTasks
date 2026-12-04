//convert the password to hashcode
// import bcrypt from "bcryptjs";

// const password = "rahul123";
// const hashedPassword = await bcrypt.hash(password, 12);
// console.log("Original:", password);
// console.log("Hashed:", hashedPassword);


//Check the password is match or not
import bcrypt from "bcryptjs";

const password = "rahul123";

const hashedPassword = await bcrypt.hash(password, 12);

const isMatch = await bcrypt.compare("rahul123", hashedPassword);

console.log(isMatch);
