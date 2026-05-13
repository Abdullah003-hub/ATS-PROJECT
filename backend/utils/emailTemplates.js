const welcomeEmail = (name) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
        .body { padding: 40px 30px; }
        .body h2 { color: #333; margin-top: 0; }
        .body p { color: #666; line-height: 1.6; font-size: 16px; }
        .btn { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 20px; }
        .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; color: #999; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Welcome to ATS</h1>
        </div>
        <div class="body">
            <h2>Hello ${name}!</h2>
            <p>Your account has been created successfully. You can now browse job listings, apply for positions, and track your applications.</p>
            <p>Start exploring opportunities today!</p>
            <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}" class="btn">Get Started</a>
        </div>
        <div class="footer">
            <p>&copy; 2026 ATS Recruitment System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

const passwordResetEmail = (name, resetUrl) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
        .body { padding: 40px 30px; }
        .body h2 { color: #333; margin-top: 0; }
        .body p { color: #666; line-height: 1.6; font-size: 16px; }
        .btn { display: inline-block; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 20px; }
        .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; color: #999; font-size: 13px; }
        .warning { background: #fff3cd; border: 1px solid #ffc107; border-radius: 8px; padding: 12px 16px; margin-top: 20px; color: #856404; font-size: 14px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔐 Password Reset</h1>
        </div>
        <div class="body">
            <h2>Hello ${name},</h2>
            <p>You requested a password reset. Click the button below to set a new password:</p>
            <a href="${resetUrl}" class="btn">Reset Password</a>
            <div class="warning">
                ⚠️ This link expires in <strong>15 minutes</strong>. If you didn't request this, please ignore this email.
            </div>
        </div>
        <div class="footer">
            <p>&copy; 2026 ATS Recruitment System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

const interviewEmail = (candidateName, jobTitle, company, date, time, location) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
        .body { padding: 40px 30px; }
        .body h2 { color: #333; margin-top: 0; }
        .body p { color: #666; line-height: 1.6; font-size: 16px; }
        .details { background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .details p { margin: 8px 0; color: #444; }
        .details strong { color: #333; }
        .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; color: #999; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📅 Interview Invitation</h1>
        </div>
        <div class="body">
            <h2>Congratulations ${candidateName}!</h2>
            <p>You have been shortlisted for an interview. Here are the details:</p>
            <div class="details">
                <p><strong>Position:</strong> ${jobTitle}</p>
                <p><strong>Company:</strong> ${company}</p>
                <p><strong>Date:</strong> ${date}</p>
                <p><strong>Time:</strong> ${time}</p>
                <p><strong>Location:</strong> ${location}</p>
            </div>
            <p>Please confirm your attendance by replying to this email. Good luck!</p>
        </div>
        <div class="footer">
            <p>&copy; 2026 ATS Recruitment System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

const applicationStatusEmail = (candidateName, jobTitle, status) => {

    const statusColors = {
        reviewed: "#17a2b8",
        shortlisted: "#28a745",
        rejected: "#dc3545",
        accepted: "#6f42c1",
    };

    const statusMessages = {
        reviewed: "Your application is currently being reviewed by our team.",
        shortlisted: "Great news! You've been shortlisted for the next round.",
        rejected: "Unfortunately, we've decided to move forward with other candidates.",
        accepted: "Congratulations! You've been accepted for this position! 🎉",
    };

    return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f4f7fa; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, ${statusColors[status] || "#667eea"}, ${statusColors[status] || "#764ba2"}dd); padding: 40px 30px; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; }
        .body { padding: 40px 30px; }
        .body h2 { color: #333; margin-top: 0; }
        .body p { color: #666; line-height: 1.6; font-size: 16px; }
        .status-badge { display: inline-block; background: ${statusColors[status] || "#667eea"}; color: #fff; padding: 8px 20px; border-radius: 20px; font-weight: 600; text-transform: uppercase; font-size: 14px; }
        .footer { background: #f8f9fa; padding: 20px 30px; text-align: center; color: #999; font-size: 13px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📋 Application Update</h1>
        </div>
        <div class="body">
            <h2>Hello ${candidateName},</h2>
            <p>There's an update on your application for <strong>${jobTitle}</strong>:</p>
            <p>Status: <span class="status-badge">${status}</span></p>
            <p>${statusMessages[status] || "Your application status has been updated."}</p>
        </div>
        <div class="footer">
            <p>&copy; 2026 ATS Recruitment System. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;
};

module.exports = {
    welcomeEmail,
    passwordResetEmail,
    interviewEmail,
    applicationStatusEmail,
};
