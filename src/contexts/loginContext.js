import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { auth, db } from "../firebaseInit";

const loginContext = createContext();

function useLoginContext(){
  const value = useContext(loginContext)
  return value
}

function LoginContext({ children }){
  const navigate = useNavigate();
  const location = useLocation();
  const [formData,setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const isLogged = !!currentUser

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, [])

  useEffect(() => {
    console.log(currentUser);
  }, [currentUser]);

  function handleName(name){
    let errorMsg;
    setFormData(prev => ({
      ...prev,
      name
    }))
    if(!name.trim()){
      errorMsg = "Name is required"  
    }else{
      errorMsg = ''
    }
    setError(prev => ({
      ...prev,
      name:errorMsg
    }))
  }

  function handleEmail(email){
    let errorMsg;
    setFormData(prev => ({
      ...prev,
      email
    }))
    if(!email.trim()){
      errorMsg = "Email is required"  
    }else{
      errorMsg = ''
    }
    setError(prev => ({
      ...prev,
      email:errorMsg
    }))
  }

  function handlePassword(password){
    let errorMsg;
    setFormData(prev => ({
      ...prev,
      password
    }))
    if(!password.trim()){
      errorMsg = "Password is required"  
    }else{
      errorMsg = ''
    }
    setError(prev => ({
      ...prev,
      password:errorMsg
    }))
  }

  async function handleSubmit(e, type){
    e.preventDefault();
    const { name, email, password, } = formData;
    if(!email.trim() || !password.trim() || (type === 'signup' && !name.trim())){
      setError(prev => ({
        ...prev,
        ...(type === 'signup' && {name: name.trim() ? "" : "Name is required"}),
        email: email.trim() ? "" : "Email is required",
        password: password.trim() ? "" : "Password is required"
      }))
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError(prev => ({
        ...prev,
        email: "Please enter a valid email address"
      }));
      return;
    }

    if(password.length < 6){
      setError(prev => ({
        ...prev,
        password: "Password must be at least 6 characters"
      }));
      return;
    }

    setError({});

    try {
      if(type === 'signup'){
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), {
          name,
          email: user.email,
          createdAt: new Date(),
        });
        toast.success("User added successfully");
        setFormData({name: "", email: "", password: ""});
        navigate('/');
        
        // NOTE: this logic is without authentication
        //add to firebase database
        // const docRef = doc(db, "users", email);
        // const docSnap = await getDoc(docRef);
        // if (docSnap.exists()) {
        //   toast.error("Email already exists!");
        //   return;
        // }
  
        // const hashedPassword = await bcrypt.hash(password, 10);
        // await setDoc(doc(db, "users", email), {
        //   ...formData,
        //   password: hashedPassword,
        //   createdAt: new Date(),
        // });
        // toast.success("User added successfully");
        // setIsLogged(true);
        // setFormData({name: "", email: "", password: ""});
        // navigate('/');
        // return
      }
      
      if(type === 'signin'){
        await signInWithEmailAndPassword(auth, email, password)
        toast.success("User logged in successfully!");
        setFormData({name: "", email: "", password: ""});
        navigate('/');

        // NOTE: this logic is without authentication
        // get the user document
        // const docRef = doc(db, "users", email);
        // const docSnap = await getDoc(docRef);
  
        // if (docSnap.exists()) {
          // console.log("Document data:", docSnap.data());
          // const isValidPassword = await bcrypt.compare(password, docSnap.data().password);
          // if(!isValidPassword){
          //   setError(prev => ({
          //     ...prev,
          //     password: "Invalid Password!"
          //   }))
          //   return
          // }
          // toast.success("User logged in successfully!");
          // setIsLogged(true);
          // localStorage.setItem('isLogged', 'true');
          // setFormData({name: "", email: "", password: ""});
          // navigate('/');
          
        // } else {
          // toast.error("User not found!");
          // console.log("No such document!");
          // setIsLogged(false);
          // localStorage.setItem('isLogged', 'false');
        // }
      }
    } catch (error) {
      console.error("Error signing in:", error);
      if (error.code === 'auth/email-already-in-use') {
        toast.error("Email already exists!");
      } else if (error.message === 'auth/invalid-credential') {
        toast.error("Invalid email or password!");
      } else {
        toast.error("Something went wrong! Please try again.");
      }
    }
  }

  async function handleLogout() {
    // navigate('/');
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      navigate('/');
      // onAuthStateChanged will update currentUser state to null automatically
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Failed to log out: " + error.message);
    }
  }

  useEffect(() => {
    setError({});
  }, [location.pathname]);

  const value = {
    error,
    formData,
    isLogged,
    currentUser,
    handleName, 
    handleEmail,
    handleSubmit, 
    handleLogout,
    handlePassword,
  }

  return(
    <loginContext.Provider value={value}>
      {children}
    </loginContext.Provider>
  )
}

export { loginContext, useLoginContext };
export default LoginContext;