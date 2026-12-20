
import fs from 'fs';
import path from 'path';

const sessionFile = path.resolve('playwright/.auth/sessionStorage.json');

export async function saveSessionStorage(page) {
    const sessionData = await page.evaluate(() => {
        return Object.entries(sessionStorage);
    });

    //Diagnostic purpose
    //console.log('SessionStorage keys:', sessionData.map(([key]) => key));
    //console.log('SessionStorage entry count:', sessionData.length);

    fs.mkdirSync(path.dirname(sessionFile), { recursive: true });
    
    fs.writeFileSync(
        sessionFile,
        JSON.stringify(sessionData, null, 2)
    );
}

export async function loadSessionStorage(context, baseURL) {
    const sessionData = JSON.parse(
        fs.readFileSync(sessionFile, 'utf-8')
    );

    //Diagnostic purpose
    //console.log('Restoring sessionStorage keys:', sessionData.map(([key]) => key));

    const origin = new URL(baseURL).origin;

    await context.addInitScript(({ data, allowedOrigin }) => {
        if (window.location.origin === allowedOrigin) {
            for (const [key, value] of data) {
                window.sessionStorage.setItem(key, value);
            }
        }
    }, { data: sessionData, allowedOrigin: origin });
}
