




import jwt from 'jsonwebtoken'
import axios from 'axios';
export const userAuth = async (req, res, next) => {
    try {
     
  const token =req.headers.authorization.split(' ')[ 1 ];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
     const decoded = jwt.verify(token, process.env.JWT_SECRECT_KEY);
     console.log(decoded)

 console.log("token",token)
   
const jwttoken=token.replace("Bearer","").trim()
console.log(jwttoken)
  

        const response = await axios.get(`${process.env.BASE_URL}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const user = response.data.user;
     console.log(user.email)
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        req.user = user;
        next();   
    }
    catch (error) {
        res.status(500).json(error);
    }}


///...//
export const driverAuth = async (req, res, next) => {
    try {
     
  const token =req.headers.authorization.split(' ')[ 1 ];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
     const decoded = jwt.verify(token, process.env.JWT_SECRECT_KEY);
     console.log(decoded)

 console.log("token",token)
   
const jwttoken=token.replace("Bearer","").trim()
console.log(jwttoken)
  

        const response = await axios.get(`${process.env.BASE_URL2}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const user = response.data.user;
     console.log(user.email)
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        req.user = user;
        next();
    
    }
    catch (error) {
        res.status(500).json(error);
    }
}


