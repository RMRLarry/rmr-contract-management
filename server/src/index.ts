import dotenv from 'dotenv';
import VendorContractApp from './app';

// Load environment variables
dotenv.config();

const PORT = parseInt(process.env.PORT || '5000', 10);

// Create and start the application
const app = new VendorContractApp();
app.listen(PORT);
