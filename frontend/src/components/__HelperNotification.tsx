import React from 'react'
import '@/styles/HelperNotification.css'
import helperList from './JSON/HelperNotification.json';

type HelperNotificationProps = {
  type: "posted-recipes" | "community-forum" | string,
  onClose?: () => void;
}

export default function HelperNotification({type, onClose}: HelperNotificationProps) {
  // Find the helper data by key
  const helperData = helperList.find(item => item.key === type);

  // Set default values if data not found
  const title = helperData?.title || 'Help';
  const message = helperData?.message || 'No information available.';

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="Helpernotification">
      <p className="Helper-Title">{title}</p>
      <p className="Helper-Message">{message}</p>
      <button className="Helper-Button" onClick={handleClose}>
        I understand now
      </button>
    </div>
  )
}