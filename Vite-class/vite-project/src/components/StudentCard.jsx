const StudentCard =(props)=>{
    const {fname,lname,age}=props
    return(<>
            <div className="w-[300px] border-2 shadow-lg rounded-md p-5 ml-105">
                FirstName : {fname} <br />
                LastName : {lname} <br />
                FullName : {fname} {lname} <br />
                Age : {age}

            </div>
           </>
    )
}

export default StudentCard