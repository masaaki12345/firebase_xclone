import React, { useEffect, useState } from 'react'
import './Timeline.css';
import Tweetbox from './Tweetbox';
import Post from './Post';
import db from '../../Firebase';
import { collection, getDocs, onSnapshot, orderBy, query, } from 'firebase/firestore';
import { AnimatePresence,motion } from 'framer-motion';
import { Opacity } from '@mui/icons-material';
import { duration } from '@mui/material';


const Timeline = () => {

  const [posts,setPosts] = useState([]);

useEffect(()=>{
    const postData = collection(db,'posts');
    const q = query(postData,orderBy('timestamp','desc'));
  // getDocs(q).then((querySnapshot)=>{
    // console.log(querySnapshot.docs.map((doc)=>doc.data()));
    // setPosts(querySnapshot.docs.map((doc)=> doc.data()));
  // });
  onSnapshot(q,(querySnapshot)=>{
    setPosts(querySnapshot.docs.map((doc)=>doc.data()));
  });
},[]);

  return (
    <div className='timeline'>
        <div className='timeline_header'>
            <h2>ホーム</h2>
        </div>
      <Tweetbox/>
      <AnimatePresence>
      {posts.map((post) => (
        <motion.div
        key={post.text}
        initial={{ opacity:0,rotateY:-90,x: -50 }}
        animate={{ opacity: 1,rotateY: 0 ,x:0}}
        exit={{ opacity: 0,rotateY:90,x:50}}
        transration={{
          duration:1,
          ease:[0.16,1,0.3,1],
          rotateY:{duration:0.6}
        }}
        >
      <Post 
      key={post.text}
      displayName={post.displayName}
      userName={post.userName}
      verified={post.verified}
      text={post.text}
      avatar={post.avatar}
      image={post.image}/>
      </motion.div>
      ))}
      </AnimatePresence>
    </div>
  )
}

export default Timeline
