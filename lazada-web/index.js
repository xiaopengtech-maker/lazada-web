const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Shortlink API URL
const SHORTLINK_API = process.env.SHORTLINK_API || 'https://shortlink-nu-ten.vercel.app/api/shorten';

// API: Get MoMo link using cookies
app.post('/api/get-momo-link', async (req, res) => {
    try {
        const { cookies } = req.body;
        
        if (!cookies || cookies.length === 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Cookies are required'
            });
        }

        // Payment options URL
        const paymentUrl = 'https://pages.lazada.vn/wow/gcp/route/lazada/vn/upr_1000345_lazada/channel/vn/upr-router/vn?wh_pid=/lazada/channel/vn/lazpay-warchest/payoptions-card-list&hybrid=1&data_prefetch=true&prefetch_replace=1&at_iframe=1&disable_pull_refresh=true&spm=a2o4n.lzd80272972&lzd_navbar_hidden=true&wx_navbar_transparent=true&hide_h5_title=true&disable_bounces=true&wxvNoHistory=true';

        // Convert cookies array to cookie string
        const cookieString = cookies.map(c => `${c.name}=${c.value}`).join('; ');

        // Fetch payment page with cookies
        const response = await fetch(paymentUrl, {
            headers: {
                'Cookie': cookieString,
                'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
            }
        });

        const html = await response.text();
        
        // Try to extract MoMo link from HTML
        // This is a simplified version - actual implementation may need more complex parsing
        let paymentLink = null;
        
        // Look for MoMo payment link patterns in the HTML
        const patterns = [
            /https:\/\/payment\.momo\.vn\/v2\/gateway\/pay\?t=[^"'\s&]+&s=[^"'\s&]+/g,
            /payment\.momo\.vn[^"'\s]*/g
        ];

        for (const pattern of patterns) {
            const matches = html.match(pattern);
            if (matches && matches.length > 0) {
                paymentLink = matches[0];
                if (!paymentLink.startsWith('http')) {
                    paymentLink = 'https://' + paymentLink;
                }
                break;
            }
        }

        if (!paymentLink) {
            return res.status(404).json({
                status: 'error',
                message: 'Could not find MoMo payment link. You may need to click MoMo wallet manually.'
            });
        }

        // Try to shorten the link
        let shortLink = null;
        let shortenError = null;

        try {
            const shortenResponse = await fetch(SHORTLINK_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ url: paymentLink })
            });

            if (shortenResponse.ok) {
                const data = await shortenResponse.json();
                if (data.shortUrl) {
                    shortLink = data.shortUrl;
                }
            }
        } catch (err) {
            shortenError = err.message;
        }

        res.json({
            status: 'success',
            paymentLink: paymentLink,
            shortLink: shortLink,
            shortenError: shortenError
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`🚀 Lazada MoMo Web running at http://localhost:${PORT}`);
    console.log(`📱 Open http://localhost:${PORT} in your browser`);
});
