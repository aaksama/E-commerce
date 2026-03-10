 const  registerUser=async(formData)=>{

  const niceData = new FormData();
  Object.entries(formData).map(([key, value]) => {
    niceData.append(key, value);
  })
  console.log("yeha asasam")

      try{
        const response = await fetch('http://localhost:5000/api/auth/post',{
            method:"POST",
            body:niceData,
            credentials:'include'
        })

        if(!response.ok){
            return "error vago"
        }
                const data = await response.json();
                return data;


    }catch(error){
        throw new Error(error);
    }
}

 export default registerUser;