import React from 'react'


const Card = ({elem,img3,img4,del,edit}) => {
  return (
    <div>
  <div className='flex items-center gap-[130px]'>


   <img className='w-[350px] h-[223px] rounded-[15px] shadow shadow-[black]' src={elem.img} alt="" />
   <div>
   <h1 className='text-[40px] text-[#335781]'>{elem.name}</h1>
   <p className='text-[25px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br /> eiusmod tempor incididunt ut labore et dolore magna aliqua. <br /> Lectus quisque magna in nisl nibh bibendum ipsum, elit duis. Donec.</p>
    <div className='flex items-center gap-[70px]'>
           <div>
            <p className='text-[#000000c3]'>Samatha Leuthex</p> 
            <p className='text-[#8080805b]'>May 5, 3 min read</p>
           </div>
           <div className='flex gap-[20px]'>
             <img src={img4} alt="" />
             <img src={img3} alt="" />
           </div>

           <div className='flex gap-[20px]'>
     <button className='border p-[5px] pl-[10px] pr-[10px] rounded-[8px]' onClick={()=>del(elem.id)}>Delete</button>
     <button className='border p-[5px] pl-[10px] pr-[10px] rounded-[8px]' onClick={()=>edit(elem)}>Edit</button>
           </div>
         </div>
   </div>



  </div>
</div>)}
export default Card