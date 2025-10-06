import { React, useState, useEffect } from "react";
import Empty from "./Empty";
import { ToastContainer, toast } from "react-toastify";
const Manager = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: "",
  });
  const [passwordArray, setPasswordArray] = useState([]);
  const [revealpasswordid, setRevealpasswordid] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;

  const getPasswords = async () =>{
    setIsLoading(true);
    try{
      const res = await fetch(API_URL);
      if(!res.ok) throw new Error("Failed to fetch passwords");
      const passwords = await res.json();
      setPasswordArray(passwords);
    }catch (error){
      console.error(error);
      toast.error("Could not fetch passwords.");
    }finally{
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPasswords(); 
  }, []);
  
  const showPassword = () => {
  setIsPasswordVisible(!isPasswordVisible);
  };

  const togglePassword = (id)=>{
    if(revealpasswordid === id){
      setRevealpasswordid(null)
    }else{
      setRevealpasswordid(id);
    }
  };
  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
  const savePassword = async (params) => {
    if (form.site.length === 0 || form.username.length === 0 || form.password.length === 0){
      return toast.error("All fields are required.",{theme:"colored", style:{backgroundColor:"#e11d48"}, position:"top-center" });
    }
    setIsLoading(true);

    try{
      let url = API_URL;
      let method = "POST";
      
      if(form.id){
        url = `${API_URL}/${form.id}`;
        method = "PUT";
      }

      const res = await fetch(url,{
        method:method,
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(form)
      });

      if(!res.ok) throw new Error("Failed to save password");

      setForm({ site: "", username: "", password: ""});
      toast("Password saved!");
      getPasswords();
    }catch (error){
      console.error(error);
      toast.error("Failed to save password");
    }finally{
      setIsLoading(false);
    }
  };


  

  const copyText = (text) => {
    toast("Copied to clipboard!", {
      position: "bottom-center",
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const parseUrl = (url) => {
    if (!url) {
      return { href: '', display: '' };
    }
    const absoluteUrl = (url.startsWith('http://') || url.startsWith('https://')) ? url : `https://${url}`;
    try {
      const parsedUrl = new URL(absoluteUrl);
      let displayHostname = parsedUrl.hostname;

      if (displayHostname.startsWith('www.')) {
        displayHostname = displayHostname.slice(4);
      }
      return {
        href: absoluteUrl,      
        display: displayHostname 
      };
    } catch (error) {
      return {
        href: absoluteUrl, 
        display: url       
      };
    }
  };

  const deletePassword =async(id)=>{
    if(confirm("Are you sure you want to delete this password?")){
      setIsLoading(true);
      try{
        const res = await fetch(`${API_URL}/${id}`,{method:"DELETE"});
        if(!res.ok) throw new Error("Failed to delete password");

        toast("Password deleted!");
        getPasswords();
      }catch(error){
        console.error(error);
        toast.error("Failed to delete password");
      }finally{
        setIsLoading(false);
      } 
    }
  };

  const editPassword =(id)=>{
    const passwordToEdit = passwordArray.find(i => i._id === id);
    if(passwordToEdit){
      setForm({
        site:passwordToEdit.site, 
        username:passwordToEdit.username, 
        password:passwordToEdit.password, 
        id:passwordToEdit._id});
    }
  }

  const handleKeyPress =(e)=>{
    if(e.key === "Enter"){
      savePassword();
    }
  }

  return (
    <>
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        closeButton={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="mycontainer bg-purple-200 max-md:pt-2">
        <h1 className="text-center font-bold text-4xl">
          <span className="text-purple-500">[</span>Pass
          <span className="text-purple-500">Man</span>]
          <p className="tagline font-mono text-gray-800 text-center mt-2 text-lg">
            {"{secure: "} <span className="text-purple-600">true</span>
            {", accessible: "}
            <span className="text-purple-600">only_by_you</span>
            {"}"}
          </p>
        </h1>
        <div className=" flex flex-col p-4 gap-2">
          <input
            placeholder="Enter website URL"
            className="focus:bg-white rounded-full p-2 border-purple-900 border-2 outline-0 focus:border-purple-700 bg-purple-100 w-full "
            type="text"
            value={form.site}
            name="site"
            onChange={handleChange}
            id="site"
          />
          <div className="flex flex-col md:flex-row gap-2 md:gap-5 w-full justify-around">
            <input
              placeholder="Enter Username"
              className="focus:bg-white rounded-full p-2 border-purple-900 border-2 outline-0 focus:border-purple-700 bg-purple-100 w-full"
              type="text"
              value={form.username}
              name="username"
              onChange={handleChange}
              id="username"
            />
            <div className="relative w-full flex items-center">
              <input
                placeholder="Enter Password"
                className="focus:bg-white rounded-full p-2 border-purple-900 border-2 outline-0 focus:border-purple-700 bg-purple-100 w-full"
                type={isPasswordVisible?"text":"password"}
                value={form.password}
                name="password"
                onChange={handleChange}
                id="password"
                onKeyDown={handleKeyPress}
              />
              <span
                className="absolute right-1 cursor-pointer"
                onClick={showPassword}
              >
                <img src={isPasswordVisible ? "/icons/eye_show.svg" : "/icons/eye.svg"} alt="eye" />
              </span>
            </div>
          </div>
          <button
            className="flex justify-center items-center gap-2 self-center bg-purple-600 hover:bg-purple-500 border-2 border-purple-900 cursor-pointer rounded-full text-white px-3 py-2 font-semibold w-fit"
            onClick={savePassword}
            disabled={isLoading}
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
              colors="primary:#fff"
              style={{ width: "30px", height: "30px" }}
            ></lord-icon>
            {isLoading ? "Saving..." :"Save Password"}
          </button>
        </div>

        <div className="passwords p-4 flex flex-col gap-2">
          <h2 className="font-bold text-2xl">
            Your <span className="text-purple-500">Passwords</span>
          </h2>
          {isLoading && passwordArray.length === 0 ? <p>Loading...</p> : null}
          {!isLoading && passwordArray.length === 0 && <Empty />}
          {passwordArray.length != 0 && (
            <table className="table-auto w-full overflow-hidden rounded-md">
              <thead className="bg-purple-800 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-purple-300">
                {passwordArray.map((item) => {
                  const urlData = parseUrl(item.site)
                  return (
                    <tr key={item._id} className="not-last:border-b border-white">
                      <td className="text-center w-1/4 py-2 not-last:border-r border-white">
                        <div className="flex justify-between items-center gap-2 px-2">
                          <a
                            className="grow text-center hover:underline"
                            href={urlData.href}
                            target="_blank"
                          >
                            {urlData.display}
                          </a>
                          <div
                            className="lordiconcopy size-7 cursor-pointer shrink-0"
                            onClick={() => {
                              copyText(item.site);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/fspidoxv.json"
                              trigger="hover"
                              colors="primary:#000"
                              title="Copy"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="text-center w-1/4 py-2 not-last:border-r border-white">
                        <div className="flex justify-between items-center gap-2 px-2">
                          <span className="grow text-center">
                            {item.username}
                          </span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer shrink-0"
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/fspidoxv.json"
                              trigger="hover"
                              colors="primary:#000"
                              title="Copy"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="text-center w-1/4 py-2 not-last:border-r border-white">
                        <div className="flex justify-between items-center gap-2 px-2">
                            <span className="grow text-center">
                              {revealpasswordid===item._id?item.password:"••••••••"}
                            </span>
                          <div className="flex justify-between items-center gap-2">
                            
                          <span className="cursor-pointer shrink-0" onClick={()=>togglePassword(item._id)} title="Show password">
                              <img src={revealpasswordid===item._id ? "/icons/eye_show.svg" : "/icons/eye.svg"} alt="eye" />
                            </span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer shrink-0"
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/fspidoxv.json"
                              trigger="hover"
                              colors="primary:#000"
                              title="Copy"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                              </div>
                          </div>
                        </div>
                      </td>
                      <td className="text-center w-1/4 py-2 not-last:border-r border-white">
                        <span className="grow text-center cursor-pointer" onClick={()=>{editPassword(item._id)}} title="Edit">
                          <lord-icon
                            src="https://cdn.lordicon.com/kydcudfv.json"
                            trigger="hover"
                            colors="primary:#000"
                            
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "2px",
                            }}
                          ></lord-icon>
                        </span>
                        <span className="grow text-center cursor-pointer" onClick={()=>{deletePassword(item._id)}} title="Delete">
                          <lord-icon
                            src="https://cdn.lordicon.com/xyfswyxf.json"
                            trigger="hover"
                            colors="primary:#000"
                            
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "2px",
                            }}
                          ></lord-icon>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
