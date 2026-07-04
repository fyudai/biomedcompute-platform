/**
 * The Container function helps to have sections with the same property
 */
import { ReactNode } from "react";

interface ContainerProps {
    children: ReactNode;
}

export default function Container({
    children,
}: ContainerProps) {
    return (
        <div className="mx-auto w-full max-w-[96rem] px-6 lg:px-8">
            {children}
        </div>
    );
}