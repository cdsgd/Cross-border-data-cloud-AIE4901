
import axios from 'axios';

// ------------------------------------------------------------------
// API Definitions based on HKEdge 2.6 Documentation
// ------------------------------------------------------------------

export interface QRCodeRequest {
    client_id: string;
    client_secret: string; // SECURITY WARNING: Handling secret on client side is risky
    patient_id: string;
    hospital_id: string;
    request_id: string;
    timestamp: number;
    nonce: string;
}

export interface QRCodeData {
    qr_id: string;
    qr_data: string;
    qr_image_url: string;
    expires_at: string;
    valid_for_hours: number;
}

export interface QRCodeResponse {
    success: boolean;
    data: QRCodeData;
}

// ------------------------------------------------------------------
// API Client Configuration
// ------------------------------------------------------------------

// Using v2.6 base URL pattern as seen in existing policyApi.js logic
// Documentation mentioned v2.1 in some places, but v2.6 seems current for project
const BASE_URL = 'https://api.hkedge.com/v2.6';

const qrApiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

// ------------------------------------------------------------------
// Helper Functions
// ------------------------------------------------------------------

/**
 * Generates signatures and headers required by the HKEdge API.
 * In a production environment, this should be done on a backend server.
 */
const generateHeaders = (params: QRCodeRequest) => {
    // Placeholder for WeChat/Signature headers as required by doc.
    // Implementing full signature logic would require crypto lib + exact spec.
    // For now, passing the key headers mentioned.
    return {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${accessToken}`, // Needs token management integration
        // 'X-Signature': ... // Needs signature generation logic
    };
};

// ------------------------------------------------------------------
// Main API Function
// ------------------------------------------------------------------

/**
 * Calls the /qr/generate endpoint to get a QR code for hospital check-in.
 * 
 * @param params The detailed request parameters including patient and hospital IDs.
 * @returns Promise resolving to the QR code data.
 */
export const generateQRCode = async (params: QRCodeRequest): Promise<QRCodeData> => {
    try {
        const response = await qrApiClient.post<QRCodeResponse>('/qr/generate', params, {
            headers: generateHeaders(params),
        });

        if (response.data && response.data.success) {
            return response.data.data;
        } else {
            throw new Error('API returned success=false');
        }
    } catch (error) {
        console.error('QR Code API Error:', error);
        throw error;
    }
};
