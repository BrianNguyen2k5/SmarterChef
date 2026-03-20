import React, {useState} from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/__PopupNotification.css';
import message from '@/components/JSON/messageWindow.json'

type MessageWindowVar = {
	MaTinNhan: number;
	MaND: number;
	NgayGuiTin: string;
	NoiDungTin: string;
	SeenTin: boolean
}

function getTodayString() {
	const today = new Date();
	const dd = String(today.getDate()).padStart(2, '0');
	const mm = String(today.getMonth() + 1).padStart(2, '0');
	const year = today.getFullYear();
	return `${dd}/${mm}/${year}`;
}

const MessWinSetting = () => {
	return (
		<div className="setting-container">
			<div className="setting1">
				<i className="bi bi-check-lg" style={{color: "green", fontSize: "1.3rem"}}></i>
				<span 
					className="setting-text" 
					style={{color: "var(--word-light-gray)", fontSize: "0.9rem", marginLeft: "0.5rem"}}
				>Mark all as already read</span>
			</div>
		</div>
	)
}

const MessageWindow = () => {
	const validateMess = (message as MessageWindowVar[]).filter(
		(msg) => msg.NgayGuiTin && msg.NoiDungTin
	);

	const reverseMess = validateMess.reverse();

	const groupDate = reverseMess.reduce((acc, msg) => {
		(acc[msg.NgayGuiTin] = acc[msg.NgayGuiTin] || []).push(msg);
		return acc
	}, {} as Record<string, MessageWindowVar[]>)

	const todayDate = getTodayString();

	const [settingWindow, setSettingWindow] = useState(false);
	return (
		<div className="pop-up-container">
			<div className="popup-header">
				<div className="header-title">
					<i className="bi bi-bell-fill"></i>
					<p className="text">Message</p>
				</div>
				<div className="header-setting">
					<i 
						className="bi bi-gear-fill"
						onClick={() => setSettingWindow((prev) => !prev)}
					></i>
				</div>
				{settingWindow && MessWinSetting()}
			</div>

			<div className="contents">
				<div className="full-and-not-read">
					<span className="full-text">Full</span>
					<span className="not-read-text">Not read</span>
				</div>
				<div className="message-content">
					{Object.entries(groupDate).map(([date, msgs]) => (
						<div key={date}>
							<p className="message-time">
								{date === todayDate ? 'Newest' : date}
							</p>
							<ul className="message-text">
								{msgs.map((msg) => (
									<li 
										key={msg.MaTinNhan}
										className="message"
										dangerouslySetInnerHTML={{
											__html: msg.NoiDungTin.replace(/"([^']+)"/g, '<a>"$1"</a>')
										}}
									></li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
export default MessageWindow