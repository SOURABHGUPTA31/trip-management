import { useState, useEffect } from 'react';

const useToast = () => {
    const [toast, setToast] = useState({ message: '', isVisible: false });

    const showToast = (message) => {
        setToast({ message, isVisible: true });
    };

    const hideToast = () => {
        setToast({ message: '', isVisible: false });
    };

    useEffect(() => {
        if (toast.isVisible) {
            const timer = setTimeout(() => {
                hideToast();
            }, 3000); 

            return () => clearTimeout(timer);
        }
    }, [toast.isVisible]);

    return { toast, showToast, hideToast };
};

export default useToast;