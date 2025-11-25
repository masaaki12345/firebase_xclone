
import React, { useState } from 'react'
import TwitterIcon from '@mui/icons-material/Twitter';
import SidebarOption from './SidebarOption';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import MenuIcon from '@mui/icons-material/Menu';
import { Button } from '@mui/material';
import "./Sidebar.css";

const SideBar = () => {
    const [open, setOpen] = useState(false);
    const handleMenuClick = () => setOpen(!open);
    return (
        <>
            <div className="sidebar_hamburger" onClick={handleMenuClick}>
                <MenuIcon fontSize="large" />
            </div>
            <div className={`sidebar${open ? ' sidebar--open' : ''}`}>
                <TwitterIcon className='sidebar_twitterIcon'/>
                <SidebarOption text="ホーム" Icon={HomeIcon} active/>
                <SidebarOption text="話題を検索" Icon={SearchIcon}/>
                <SidebarOption text="通知" Icon={NotificationsNoneIcon}/>
                <SidebarOption text="メッセージ" Icon={MailOutlineIcon}/>
                <SidebarOption text="ブックマーク" Icon={BookmarkBorderIcon}/>
                <SidebarOption text="リスト" Icon={ListAltIcon}/>
                <SidebarOption text="プロフィール" Icon={PermIdentityIcon}/>
                <SidebarOption text="もっとみる" Icon={MoreHorizIcon}/>
                <Button variant='outlined' fullWidth className='sidebar_tweet'>ツイートする</Button>
            </div>
        </>
    )
}

export default SideBar
