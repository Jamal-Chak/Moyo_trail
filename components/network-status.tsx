"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

type ConnectionType = 'slow-2g' | '2g' | '3g' | '4g' | 'unknown';

interface NetworkStatusProps {
    onSlowConnection?: () => void;
}

export function NetworkStatus({ onSlowConnection }: NetworkStatusProps) {
    const [connectionType, setConnectionType] = useState<ConnectionType>('unknown');
    const [isSlowConnection, setIsSlowConnection] = useState(false);

    useEffect(() => {
        // Check if Network Information API is available
        const connection = (navigator as any).connection ||
            (navigator as any).mozConnection ||
            (navigator as any).webkitConnection;

        const updateConnectionStatus = () => {
            if (connection) {
                const effectiveType = connection.effectiveType;
                setConnectionType(effectiveType);

                const isSlow = effectiveType === 'slow-2g' || effectiveType === '2g';
                setIsSlowConnection(isSlow);

                if (isSlow && onSlowConnection) {
                    onSlowConnection();
                }
            }
        };

        // Initial check
        updateConnectionStatus();

        // Listen for connection changes
        if (connection) {
            connection.addEventListener('change', updateConnectionStatus);
            return () => connection.removeEventListener('change', updateConnectionStatus);
        }
    }, [onSlowConnection]);

    // Don't show banner for fast connections
    if (!isSlowConnection) {
        return null;
    }

    return (
        <div className="fixed top-0 left-0 right-0 z-50 bg-orange-500 text-white px-4 py-2 text-sm text-center">
            <div className="flex items-center justify-center gap-2">
                <WifiOff className="h-4 w-4" />
                <span>
                    Slow connection detected - Images and features optimized for your network
                </span>
            </div>
        </div>
    );
}

// Hook to detect slow connections for conditional rendering
export function useNetworkStatus() {
    const [isSlowConnection, setIsSlowConnection] = useState(false);
    const [connectionType, setConnectionType] = useState<ConnectionType>('unknown');

    useEffect(() => {
        const connection = (navigator as any).connection ||
            (navigator as any).mozConnection ||
            (navigator as any).webkitConnection;

        const updateConnectionStatus = () => {
            if (connection) {
                const effectiveType = connection.effectiveType;
                setConnectionType(effectiveType);
                setIsSlowConnection(effectiveType === 'slow-2g' || effectiveType === '2g');
            }
        };

        updateConnectionStatus();

        if (connection) {
            connection.addEventListener('change', updateConnectionStatus);
            return () => connection.removeEventListener('change', updateConnectionStatus);
        }
    }, []);

    return { isSlowConnection, connectionType };
}
