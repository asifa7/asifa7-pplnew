
import React, { useState } from 'react';
import Modal from './common/Modal';
import Icon from './common/Icon';
import { SOCIAL_USERS } from '../constants/socialData';

interface PostComposerProps {
    isOpen: boolean;
    onClose: () => void;
    onPost: (text: string) => void;
}

const PostComposer: React.FC<PostComposerProps> = ({ isOpen, onClose, onPost }) => {
    const [text, setText] = useState('');
    
    const handleSubmit = () => {
        if (text.trim()) {
            onPost(text);
            setText('');
            onClose();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create Post" size="lg">
            <div className="flex flex-col h-[50vh]">
                <div className="flex items-center gap-3 mb-4">
                    <img src={SOCIAL_USERS['me'].avatarUrl} className="w-10 h-10 rounded-full object-cover" alt="Me" />
                    <div>
                        <p className="font-bold text-white">{SOCIAL_USERS['me'].displayName}</p>
                        <button className="text-xs text-neutral-400 border border-neutral-700 rounded-full px-2 py-0.5 flex items-center gap-1">
                            Public <Icon name="chevronDown" className="w-3 h-3" />
                        </button>
                    </div>
                </div>
                
                <textarea 
                    className="flex-grow bg-transparent text-white text-lg resize-none focus:outline-none placeholder-neutral-500"
                    placeholder="What's on your mind?"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                ></textarea>

                <div className="mt-4 border-t border-neutral-800 pt-4 flex justify-between items-center">
                    <div className="flex gap-4 text-neutral-400">
                        <button className="hover:text-green-500 transition-colors"><Icon name="camera" /></button>
                        <button className="hover:text-blue-500 transition-colors"><Icon name="video" /></button>
                        <button className="hover:text-red-500 transition-colors"><Icon name="location" /></button>
                    </div>
                    <button 
                        onClick={handleSubmit}
                        disabled={!text.trim()}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Post
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default PostComposer;
