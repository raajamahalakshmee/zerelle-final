# Azure Computer Vision Setup Guide

## Overview

Azure Computer Vision provides advanced image analysis capabilities for the Zerelle platform. This guide will help you set up Azure Computer Vision API and configure it properly.

## Prerequisites

1. **Azure Account**: You need an active Azure subscription
2. **Node.js**: Version 16 or higher
3. **npm**: Version 8 or higher

## Step-by-Step Setup

### 1. Create Azure Account

1. Go to [Azure Portal](https://portal.azure.com/)
2. Sign up for a free account or use existing subscription
3. Verify your account (credit card may be required for verification)

### 2. Create Computer Vision Resource

1. **Navigate to Azure Portal**
   - Go to [portal.azure.com](https://portal.azure.com/)
   - Sign in with your Azure account

2. **Create Resource**
   - Click "Create a resource"
   - Search for "Computer Vision"
   - Select "Computer Vision" from the results
   - Click "Create"

3. **Configure Resource**
   ```
   Subscription: [Your subscription]
   Resource group: Create new or use existing
   Region: Choose closest to you (e.g., East US, West Europe)
   Name: zerelle-vision (or your preferred name)
   Pricing tier: Free (F0) for testing, Standard (S1) for production
   ```

4. **Review and Create**
   - Review the settings
   - Click "Create"
   - Wait for deployment to complete

### 3. Get API Credentials

1. **Navigate to Your Resource**
   - Go to "All resources" in Azure Portal
   - Find your Computer Vision resource
   - Click on it

2. **Get Endpoint URL**
   - In the left menu, click "Keys and Endpoint"
   - Copy the "Endpoint" URL
   - It looks like: `https://your-resource-name.cognitiveservices.azure.com/`

3. **Get API Key**
   - In the same "Keys and Endpoint" section
   - Copy "Key 1" or "Key 2"
   - Keep this secure and don't share it

### 4. Update Environment Variables

1. **Open your `.env` file** in the backend directory:
   ```bash
   cd backend
   nano .env  # or use your preferred editor
   ```

2. **Update Azure Configuration**:
   ```env
   AZURE_COMPUTER_VISION_KEY=your-actual-azure-key-here
   AZURE_COMPUTER_VISION_ENDPOINT=https://your-resource-name.cognitiveservices.azure.com/
   ```

3. **Save the file**

### 5. Test Azure Integration

1. **Start the backend server**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Test the API**:
   ```bash
   npm run test-api
   ```

3. **Check logs** for Azure-related messages

## Alternative: Use Azure Free Tier

### Free Tier Limitations
- **1,000 transactions per month**
- **20 calls per minute**
- **Perfect for development and testing**

### Upgrade to Paid Tier
- **Standard (S1)**: $1 per 1,000 transactions
- **Enterprise**: Custom pricing

## Troubleshooting

### Common Issues

1. **"Azure Computer Vision not configured"**
   - Check your `.env` file
   - Ensure keys are not placeholder values
   - Verify endpoint URL format

2. **"401 Unauthorized"**
   - Check your API key
   - Ensure key is copied correctly
   - Verify resource is active

3. **"429 Too Many Requests"**
   - You've exceeded rate limits
   - Wait before making more requests
   - Consider upgrading to paid tier

4. **"500 Internal Server Error"**
   - Check Azure service status
   - Verify endpoint URL
   - Check network connectivity

### Debug Steps

1. **Check Environment Variables**:
   ```bash
   cd backend
   node -e "console.log('Azure Key:', process.env.AZURE_COMPUTER_VISION_KEY ? 'Set' : 'Not set')"
   node -e "console.log('Azure Endpoint:', process.env.AZURE_COMPUTER_VISION_ENDPOINT || 'Not set')"
   ```

2. **Test Azure Connection**:
   ```bash
   curl -X POST "https://your-endpoint.cognitiveservices.azure.com/vision/v3.2/analyze?visualFeatures=Categories&language=en" \
     -H "Ocp-Apim-Subscription-Key: your-key" \
     -H "Content-Type: application/json" \
     -d '{"url":"https://example.com/image.jpg"}'
   ```

3. **Check Azure Portal**:
   - Go to your Computer Vision resource
   - Check "Metrics" for usage
   - Check "Logs" for errors

## Security Best Practices

1. **Never commit API keys to version control**
2. **Use environment variables**
3. **Rotate keys regularly**
4. **Monitor usage and costs**
5. **Set up alerts for high usage**

## Cost Management

### Free Tier (F0)
- **1,000 transactions/month**
- **Good for development**

### Standard Tier (S1)
- **$1 per 1,000 transactions**
- **Unlimited transactions**
- **Production ready**

### Cost Optimization
1. **Cache results** when possible
2. **Implement rate limiting**
3. **Monitor usage patterns**
4. **Use appropriate image sizes**

## Integration with Zerelle

### Current Features Using Azure
- **Face detection and analysis**
- **Image categorization**
- **Color analysis**
- **Content moderation**
- **Text extraction (OCR)**

### Fallback Mechanism
If Azure is unavailable, the system will:
1. **Use fallback analysis**
2. **Continue with other AI services**
3. **Provide basic recommendations**
4. **Log the issue for debugging**

## Support

### Azure Support
- **Azure Documentation**: [docs.microsoft.com](https://docs.microsoft.com/en-us/azure/cognitive-services/computer-vision/)
- **Azure Status**: [status.azure.com](https://status.azure.com/)
- **Azure Support**: Available through Azure Portal

### Zerelle Support
- **GitHub Issues**: Report bugs and feature requests
- **Documentation**: Check this guide and other docs
- **Community**: Join our Discord/community channels

## Next Steps

1. **Test the integration** with sample images
2. **Monitor usage** in Azure Portal
3. **Set up alerts** for cost and usage
4. **Optimize performance** based on usage patterns
5. **Consider upgrading** to paid tier for production

## Example Usage

### Frontend Integration
```javascript
// The AI service automatically handles Azure integration
const analysis = await aiService.analyzeImageWithAzure(imagePath);
console.log('Azure Analysis:', analysis);
```

### Backend Integration
```javascript
// Azure analysis is included in comprehensive skin analysis
const comprehensiveAnalysis = await aiService.analyzeSkinImage(imagePath);
console.log('Comprehensive Analysis:', comprehensiveAnalysis);
```

## Migration from Other Services

If you're migrating from other image analysis services:

1. **Compare features** between services
2. **Test accuracy** with your use cases
3. **Evaluate costs** for your expected usage
4. **Plan migration** with minimal downtime
5. **Monitor performance** after migration
