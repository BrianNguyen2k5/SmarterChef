import React, { useState } from 'react';
import '@/styles/SubmitForm.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

type SubmitFormProps = {
    isOpen: boolean;
    onClose: () => void;
}

export default function SubmitForm({ isOpen, onClose }: SubmitFormProps) {
    const [formData, setFormData] = useState({
        FoodName: '',
        FoodDescription: '',   
        FoodImage: [] as File[],
        Ingredients: [''],
        Steps: [''],
    });

    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Prevent body scroll when modal is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle input changes
    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle array field changes
    const handleArrayChange = (field: 'Ingredients' | 'Steps', index: number, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].map((item, i) => i === index ? value : item)
        }));
    };

    // Add new item to array
    const addArrayItem = (field: 'Ingredients' | 'Steps') => {
        setFormData(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
    };

    // Remove item from array
    const removeArrayItem = (field: 'Ingredients' | 'Steps', index: number) => {
        if (formData[field].length > 1) {
            setFormData(prev => ({
                ...prev,
                [field]: prev[field].filter((_, i) => i !== index)
            }));
        }
    };

    // Handle image upload
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            const newImages = Array.from(files).slice(0, 3 - formData.FoodImage.length);
            setFormData(prev => ({
                ...prev,
                FoodImage: [...prev.FoodImage, ...newImages]
            }));
        }
    };

    // Remove image
    const removeImage = (index: number) => {
        setFormData(prev => ({
            ...prev,
            FoodImage: prev.FoodImage.filter((_, i) => i !== index)
        }));
    };

    // Validate form
    const validateForm = () => {
        if (!formData.FoodName.trim()) {
            setError('You need to finished every requested section in order to complete your recipe');
            return false;
        }
        if (!formData.FoodDescription.trim()) {
            setError('You need to finished every requested section in order to complete your recipe');
            return false;
        }
        if (formData.FoodImage.length === 0) {
            setError('You need to finished every requested section in order to complete your recipe');
            return false;
        }
        if (formData.Ingredients.some(ing => !ing.trim())) {
            setError('You need to finished every requested section in order to complete your recipe');
            return false;
        }
        if (formData.Steps.some(step => !step.trim())) {
            setError('You need to finished every requested section in order to complete your recipe');
            return false;
        }
        setError('');
        return true;
    };

    // Handle form submission
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        
        try {
            // Here you would submit the form data to your backend
            console.log('Submitting form data:', formData);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Reset form and close modal
            setFormData({
                FoodName: '',
                FoodDescription: '',   
                FoodImage: [],
                Ingredients: [''],
                Steps: [''],
            });
            setError('');
            onClose();
            
        } catch (error) {
            setError('Failed to submit recipe. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="submit-form-overlay" onClick={onClose}>
            <div className="submit-form-modal" onClick={(e) => e.stopPropagation()}>
                <div className="submit-form-header">
                    <h2 className="submit-form-title">Submit recipe form</h2>
                    <button className="close-button" onClick={onClose}>
                        &times;
                    </button>
                </div>

                <div className="submit-form-content">
                    <form onSubmit={handleSubmit}>
                    {/* Food Name */}
                    <div className="form-field">
                        <label className="form-label">1. Food name</label>
                        <input
                            type="text"
                            className="form-input"
                            value={formData.FoodName}
                            onChange={(e) => handleInputChange('FoodName', e.target.value)}
                            placeholder="Enter food name"
                        />
                    </div>

                    {/* Food Description */}
                    <div className="form-field">
                        <label className="form-label">2. Food description</label>
                        <textarea
                            className="form-textarea"
                            value={formData.FoodDescription}
                            onChange={(e) => handleInputChange('FoodDescription', e.target.value)}
                            placeholder="Enter food description"
                            rows={3}
                        />
                    </div>

                    {/* Food Images */}
                    <div className="form-field">
                        <label className="form-label">3. Food picture (max 3)</label>
                        <div className="image-upload-section" onClick={() => document.getElementById('image-input')?.click()}>
                            <i className="bi bi-camera image-upload-icon"></i>
                            <p>Click to upload images</p>
                        </div>
                        <input
                            id="image-input"
                            type="file"
                            accept="image/*"
                            multiple
                            style={{ display: 'none' }}
                            onChange={handleImageUpload}
                        />
                        
                        {formData.FoodImage.length > 0 && (
                            <div className="image-preview-container">
                                {formData.FoodImage.map((file, index) => (
                                    <div key={index} className="image-preview">
                                        <img src={URL.createObjectURL(file)} alt={`Preview ${index + 1}`} />
                                        <button
                                            type="button"
                                            className="remove-image"
                                            onClick={() => removeImage(index)}
                                        >
                                            &time;
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Ingredients */}
                    <div className="form-field">
                        <label className="form-label">4. Ingredients</label>
                        <div className="dynamic-list">
                            {formData.Ingredients.map((ingredient, index) => (
                                <div key={index} className="dynamic-item">
                                    <div className="item-number">{index + 1}</div>
                                    <input
                                        type="text"
                                        className="item-input"
                                        value={ingredient}
                                        onChange={(e) => handleArrayChange('Ingredients', index, e.target.value)}
                                        placeholder="Enter ingredient"
                                    />
                                    {formData.Ingredients.length > 1 && (
                                        <button
                                            type="button"
                                            className="remove-item"
                                            onClick={() => removeArrayItem('Ingredients', index)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <span className="add-more-link" onClick={() => addArrayItem('Ingredients')}>
                            Add more ingredients
                        </span>
                    </div>

                    {/* Steps */}
                    <div className="form-field">
                        <label className="form-label">5. Steps</label>
                        <div className="dynamic-list">
                            {formData.Steps.map((step, index) => (
                                <div key={index} className="dynamic-item">
                                    <div className="item-number">{index + 1}</div>
                                    <input
                                        type="text"
                                        className="item-input"
                                        value={step}
                                        onChange={(e) => handleArrayChange('Steps', index, e.target.value)}
                                        placeholder="Enter step"
                                    />
                                    {formData.Steps.length > 1 && (
                                        <button
                                            type="button"
                                            className="remove-item"
                                            onClick={() => removeArrayItem('Steps', index)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <span className="add-more-link" onClick={() => addArrayItem('Steps')}>
                            Add more steps
                        </span>
                    </div>

                    {/* Note */}
                    <div className="form-note">
                        Please note that when you submit this recipe, our staff will check your food information. 
                        Therefore, only when your recipe is accepted, it will be publish in the community page. If 
                        it is denied, we will not publish it and you will receive a rejecting mail from us.
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        className="submit-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit my recipe'}
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
}
