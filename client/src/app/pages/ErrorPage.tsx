import { useRouteError, isRouteErrorResponse, Link } from "react-router";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

export function ErrorPage() {
    const error = useRouteError();
    let errorMessage: string;

    if (isRouteErrorResponse(error)) {
        errorMessage = error.data?.message || error.statusText;
    } else if (error instanceof Error) {
        errorMessage = error.message;
    } else if (typeof error === 'string') {
        errorMessage = error;
    } else {
        errorMessage = 'Unknown error';
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50/50 px-4">
            <div className="max-w-md w-full text-center">
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <AlertTriangle className="w-10 h-10 text-red-600" />
                </motion.div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h1>
                <p className="text-gray-600 mb-6">
                    {errorMessage || "An unexpected error occurred. Please try again later."}
                </p>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => window.location.reload()}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Reload Page
                    </button>

                    <Link to="/">
                        <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium shadow-lg hover:shadow-primary/25 transition-all">
                            <Home className="w-4 h-4" />
                            Return Home
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
