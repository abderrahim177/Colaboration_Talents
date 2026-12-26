<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Your CoLab verification code</title>
</head>
<body style="margin:0;padding:0;background:#f6f7f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0d1210;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7f3;padding:32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #e3e7e0;border-radius:16px;">
                    <tr>
                        <td style="padding:32px 32px 8px 32px;">
                            <span style="display:inline-block;width:32px;height:32px;line-height:32px;text-align:center;border-radius:8px;background:#0d1210;color:#cff55f;font-weight:600;font-size:14px;">C</span>
                            <span style="font-size:17px;font-weight:600;letter-spacing:-0.02em;margin-left:8px;">CoLab</span>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:16px 32px 0 32px;">
                            <h1 style="margin:0;font-size:20px;line-height:28px;font-weight:600;letter-spacing:-0.02em;">Confirm your email</h1>
                            <p style="margin:12px 0 0 0;font-size:14px;line-height:22px;color:#3b453f;">
                                Hi {{ $name }}, use the code below to finish creating your CoLab account.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:24px 32px 0 32px;">
                            <div style="background:#f6f7f3;border:1px solid #e3e7e0;border-radius:12px;padding:18px 0;text-align:center;">
                                <span style="font-size:30px;line-height:36px;font-weight:600;letter-spacing:8px;color:#0d1210;">{{ $code }}</span>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:16px 32px 0 32px;">
                            <p style="margin:0;font-size:13px;line-height:21px;color:#5a625d;">
                                The code expires in {{ $expires_in }} minutes and can be used once.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:24px 32px 32px 32px;">
                            <p style="margin:0;font-size:12px;line-height:20px;color:#8a938d;">
                                If you did not create a CoLab account, you can ignore this email. Nobody can sign in without this code.
                            </p>
                        </td>
                    </tr>
                </table>
                <p style="margin:16px 0 0 0;font-size:11px;color:#8a938d;">CoLab · Casablanca, Morocco</p>
            </td>
        </tr>
    </table>
</body>
</html>
