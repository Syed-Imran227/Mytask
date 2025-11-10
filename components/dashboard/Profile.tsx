
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Input from '../ui/Input';
import Button from '../ui/Button';

const Profile: React.FC = () => {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errors, setErrors] = useState<{ name?: string; email?: string, form?: string }>({});


    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const validate = () => {
        const newErrors: { name?: string; email?: string } = {};
        if (!name) newErrors.name = 'Name is required';
        if (!email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrors({});

        if (!validate()) return;
        
        setIsLoading(true);
        try {
            await updateProfile(name, email);
            setSuccessMessage('Profile updated successfully!');
        } catch (error) {
            setErrors({ form: (error as Error).message });
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) {
        return <div>Loading profile...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <div className="flex flex-col items-center space-y-4">
                     <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-4xl font-bold text-primary-600">{user.name.charAt(0)}</span>
                    </div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-6">
                <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white mb-4">Update Profile Information</h3>
                 <form className="space-y-6" onSubmit={handleSubmit}>
                    {errors.form && <p className="text-sm text-red-600 bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{errors.form}</p>}
                    {successMessage && <p className="text-sm text-green-600 bg-green-100 dark:bg-green-900/50 p-3 rounded-md">{successMessage}</p>}
                    <Input
                        id="profile-name"
                        label="Full Name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        error={errors.name}
                    />
                     <Input
                        id="profile-email"
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={errors.email}
                    />
                    <div className="flex justify-end">
                        <Button type="submit" isLoading={isLoading} className="w-auto">
                            Save Changes
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
