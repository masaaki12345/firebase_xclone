import React, { useEffect, useState } from 'react'
import { Search } from '@mui/icons-material'
import './Widget.css'

const Widget = () => {
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://platform.twitter.com/widgets.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        }
    }, []);

    return (
        <div className={`widgets${open ? ' widgets--open' : ''}`}>
            <div className='widget_input'>
                <Search className='widget_seachIcon' />
                <input placeholder='キーワード検索' type="text" />
            </div>
            <div className='widget_widgetContainer'>
                <h2>いまどうしてる？</h2>
                <div>
                    <blockquote className='twitter-tweet'>
                        <a href="https://twitter.com/user/status/1716358192198975961"></a>
                    </blockquote>
                </div>
                <div>
                    <a href="https://twitter.com/ariyoshihiroyuki"
                        className='twitter-timeline'
                        data-height='400'></a>
                </div>
                <div>
                    <a href="https://twitter.com/share"
                        data-text='#React.js勉強中'
                        data-via='ariyoshihiroyuki'>
                        Tweet
                    </a>
                </div>
            </div>
            {/* スマホ用折りたたみボタン */}
            <div className="widget_toggle_btn" onClick={() => setOpen(!open)}>
                {open ? 'ウィジェットを閉じる' : 'ウィジェットを開く'}
            </div>
        </div>
    )
}

export default Widget
