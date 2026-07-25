import React,{useState} from 'react'

const Feedback = () => {
    const [name,setName]=useState("");
    const[message,setMessage]=useState("");
    const[submitted,setSubmitted]=useState("null");
    // handle changes;
    const handleNameChange=(e)=>{
        setName(e.target.value);
    }
     const handleMessageChange=(e)=>{
        setMessage(e.target.value);
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(!name ||!message){
            alert('please fill out both fields');
            return;
        }
        // save the feedback to state
        setSubmitted({name,message});
        //clear the form fills
        setName("");
        setMessage("");

    }
  return (
    <div style={{maxWidth:"500px",margin:"auto",padding:"20px"}}>
    <h2>Feedback Project</h2>
    <form onSubmit={handleSubmit}>
        <div>
            <label>
Name:<input type="text" value={name} onChange={handleNameChange}/>
            </label>
        </div>
        <br></br>

            <div>
            <label>
Message:<textarea rows="4" value={message} onChange={handleMessageChange}/>
            </label>
        </div>
        <br></br>
        <button type='submit'>submit</button>
    </form>
    {/*show submitted feedback if available */}
    {submitted && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>Submitted Feedback</h3>
          <p>
            <strong>Name:</strong> {submitted.name}
          </p>
          <p>
            <strong>Message:</strong> {submitted.message}
          </p>
        </div>
      )}
    </div>
  )
}

export default Feedback