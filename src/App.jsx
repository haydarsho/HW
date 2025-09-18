
import { useEffect,useState } from 'react';
import './App.css'
import img1 from './assets/logo (3).svg'
import img2 from './assets/ic_menu_48px.svg'
import img3 from './assets/ic_share_24px.svg'
import img4 from './assets/baseline-bookmarks-24px.svg'
import img5 from './assets/Rectangle 5 (1).png'
import img6 from './assets/Rectangle 5.png'
import img7 from './assets/Rectangle 5 (2).png'
import img8 from './assets/Rectangle 5 (3).png'
import axios from 'axios'
import Card from './Component/card';
import {Button,Modal} from 'antd'


function App() {
let url = "https://689c7b6658a27b18087e5ae5.mockapi.io/data";
let [users, setUsers] = useState([]);
  let [AddModal, setAddModal] = useState(false);
  let [inpAddImg, setInpAddImg] = useState("");
  let [inpAddName, setInpAddName] = useState("");
  let [EditModal, setEditModal] = useState(false);
  let [inpEditImg, setInpEditImg] = useState("");
  let [inpEditName, setInpEditName] = useState("");
  let [idx,setIdx]=useState(null)
  let [inpSearch,setSearch]=useState("")

async function get() {
  try {
    let {data} = await axios.get(url);
    setUsers(data);
  } catch (error) {
    console.error(error);
    
  }
}


  async function deleteUser(id) {
    try {
      await axios.delete(`${url}/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }


  async function AddNewUser() {
      let newObj = {
        name:inpAddName,
        img:inpAddImg,
      }
      try {
        await axios.post(url,newObj)
        get()
        setAddModal(false)
      } catch (error) {
        console.error(error); 
      }
    }

    
    function AddCancel() {
      setAddModal(false)
    }



      function EditInfo(data) {
      setEditModal(true)
      setInpEditName(data.name)
      setInpEditImg(data.img)
      setIdx(data.id)
    }

       async function EditUser() {
      try {
        let update = {
          name:inpEditName,
          img:inpEditImg
        }
        await axios.put(`${url}/${idx}`,update)
        get()
        setEditModal(false)
      } catch (error) {
        console.error(error);
        
      }
    }

        function EditCancel() {
      setEditModal(false)
    }












useEffect(()=>{
 get();
},[])
  return (
    <>


      


    
    <div className='flex gap-[300px] md:ml-[100px] md:gap-[1245px] ml-[30px] mt-[20px]'>
      <img src={img1} alt="" />
      <img src={img2} alt="" />
    </div>


    <div className='imgg mt-[30px] pt-[50px]'>

     <h1 className='text-[35px] text-center text-[white]'>Blog Afrianska</h1>
     <p className='text-center text-[20px] text-[white]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod <br /> tempor incididunt ut labore et dolore magna aliqua. </p>

    </div>




    <div className='flex ml-[100px] mt-[50px] gap-[460px]'>

    <div>
      <h1 className='text-[#356EAD]'>POPULAR</h1>
      <br />
      <h1 className='text-[40px]'>Feugiat sodales at <br /> nullam tellus.</h1>
      <br />
      <p className='text-[grey]'>Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed do eiusmod tempor <br /> incididunt ut labore et dolore magna aliqua. Mi <br /> posuere nibh tempor fringilla porta <br /> pellentesque ipsum.</p>
      <br />
      <div className='flex items-center gap-[70px]'>
        <div>
         <p className='text-[#000000c3]'>Samatha Leuthex</p> 
         <p className='text-[#8080805b]'>May 5, 3 min read</p>
        </div>
        <div className='flex gap-[20px]'>
          <img src={img4} alt="" />
          <img src={img3} alt="" />
        </div>
      </div>
    </div>
      <div><img src={img5} className='rounded-[15px]' alt="" /></div>
    </div> 


     <div className='ml-[100px] flex gap-[190px] mt-[50px]'>
      
      <div>
      <img src={img6}  className='rounded-[15px]' alt="" />
      <br />
      <h1 className='text-[#1F3F68] text-[30px]'>Porta proin tellus sed <br /> pulvinar odio eu pulvinar.</h1>
      <br />
      <p className='text-[grey]'>Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit, sed do <br /> eiusmod tempor incididunt ut labore <br /> et dolore magna aliqua. </p>
       <br />
       <div className='flex items-center gap-[70px]'>
        <div>
         <p className='text-[#000000c3]'>Samatha Leuthex</p> 
         <p className='text-[#8080805b]'>May 5, 3 min read</p>
        </div>
        <div className='flex gap-[20px]'>
          <img src={img4} alt="" />
          <img src={img3} alt="" />
        </div>
      </div>
      </div>

       <div>
      <img src={img7}  className='rounded-[15px]' alt="" />
      <br />
      <h1 className='text-[#1F3F68] text-[30px]'>Porta proin tellus sed <br /> pulvinar odio eu pulvinar.</h1>
      <br />
      <p className='text-[grey]'>Non quam tortor, proin eu <br /> egestas scelerisque purus.</p>
       <br />
       <div className='flex items-center gap-[70px]'>
        <div>
         <p className='text-[#000000c3]'>Samatha Leuthex</p> 
         <p className='text-[#8080805b]'>May 5, 3 min read</p>
        </div>
        <div className='flex gap-[20px]'>
          <img src={img4} alt="" />
          <img src={img3} alt="" />
        </div>
      </div>
      </div>

       <div>
      <img src={img8}  className='rounded-[15px]' alt="" />
      <br />
      <h1 className='text-[#1F3F68] text-[30px]'>Porta proin tellus sed <br /> pulvinar odio eu pulvinar.</h1>
      <br />
      <p className='text-[grey]'>Amet amet sed pharetra <br /> risus sit eget interdum.</p>
       <br />
       <div className='flex items-center gap-[70px]'>
        <div>
         <p className='text-[#000000c3]'>Samatha Leuthex</p> 
         <p className='text-[#8080805b]'>May 5, 3 min read</p>
        </div>
        <div className='flex gap-[20px]'>
          <img src={img4} alt="" />
          <img src={img3} alt="" />
        </div>
      </div>
      </div>
     </div>

    
    
        <Modal
        title="Edit User"
        closable={{ "aria-label": "Custom Close Button" }}
        open={EditModal}
        onOk={EditUser}
        onCancel={EditCancel}
      >
        <input type="text"value={inpEditImg}onChange={(e) => setInpEditImg(e.target.value)}placeholder="Age"className="border p-[8px] rounded-[20px] border-[grey] w-[450px]"/>
        <input type="text"value={inpEditName}onChange={(e) => setInpEditName(e.target.value)}placeholder="Name"className="border p-[8px] rounded-[20px] border-[grey] w-[450px] mt-[20px]"/>
      </Modal>


     <div className='ml-[100px] mt-[50px]'>
      <Button   type="primary" onClick={()=>setAddModal(true)}>Add</Button>
     </div>
     
      <Modal
        title="Add New User"
        closable={{ "aria-label": "Custom Close Button" }}
        open={AddModal}
        onOk={AddNewUser}
        onCancel={AddCancel}
      >
        <input type="text"value={inpAddImg}onChange={(e) => setInpAddImg(e.target.value)}placeholder="Img"className="border p-[8px] rounded-[20px] border-[grey]   w-[450px]"  />
        <input type="text"value={inpAddName}onChange={(e) => setInpAddName(e.target.value)}placeholder="Name"className="border p-[8px] rounded-[20px] border-[grey] mt-[20px] w-[450px]"/>
      
      
      </Modal>


     <input type="text" placeholder='Search Article' className='border   p-[10px] bg-[#F4F4F4] border-[#F4F4F4] rounded-[10px] w-[1325px] mt-[40px] ml-[100px]' value={inpSearch} onChange={(e)=>setSearch(e.target.value)} />

     
          <div className='ml-[100px] mt-[50px] flex flex-col gap-[50px]'>
        {users.filter((e)=>e.name.toLowerCase().includes(inpSearch.toLowerCase())).map((e) => {
          return (
            <Card key={e.id} elem = {e} del={deleteUser} img3 = {img3} edit = {EditInfo} img4 = {img4} />
          );
        })}
      </div>




        <div className='bg-[#316099] text-[white] p-[50px] mt-[80px] rounded-tr-[200px]'>


      <div className='flex gap-[470px] items-center ml-[100px]'>

       <div>
        <h1 className='text-[35px]'>Intersted to woek <br /> with our team?</h1>
        <br />
        <p className='text-[grey] text-[20px]'>Lorem ipsum dolor sit amet, consectetur adipisicing elit, <br /> sed do eiusmod tempor incididunt ut labore et dolore <br /> magna aliqua. Ut enim ad minim veniam.</p>
       </div>

       <div><button className='text-[14px] pl-[70px] p-[13px] pr-[70px] text-[white] bg-[#5A98D0] rounded-[10px]'>Let’s Talk</button></div>
      </div>


          <div><h1 className='text-[#ffffff81] mt-[40px]'>_______________________________________________________________________________________________________________________________________________</h1></div>


      <div className='flex gap-[341px] mt-[50px] ml-[100px]'>

        
       <div>

        <div className='flex gap-[15px] items-center'>
        <img src={img1} alt="" />
        <h1>Afrianska</h1>
        </div>

        <h1>A. Lorem ipsum dolor sit amet, <br /> consectetur adipisicing elit.</h1>
        <br />
        <h1>T. +62-812-7313-4321</h1>
        <br />
        <h1>E. hello.afrian@gmail.com</h1>

       </div>


       <div>
        <h1 className='text-[25px]'>About US</h1>
        <br />
        <h1>About</h1>
        <h1>What We Do</h1>
        <h1>Project</h1>
        <h1>How It Work With Us</h1>
       </div>


       <div >
        <h1 className='text-[25px]'>Follow US</h1>
        <br />
        <h1>Instagram</h1>
        <h1>Facebook</h1>
        <h1>LinkedIn</h1>
        <h1>Youtube</h1>
       </div>


      </div>
           

           <div><p className='text-[grey] ml-[100px] mt-[70px]'>2019 © Afrianska. All rights reserved.</p></div>


        </div>




    </>
  )
}

export default App
