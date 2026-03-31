'use client';

import { ReactNode } from 'react';

export default function LayoutHomeClient({
    children,
}: Readonly<{
    children: ReactNode;
}>) {
    return (
        <div>
            <main>
                {children}
            </main>
        </div>
    )
}