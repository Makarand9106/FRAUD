import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

export const useSocket = (url) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const s = io(url);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSocket(s);
        return () => s.disconnect();
    }, [url]);

    return socket;
};
