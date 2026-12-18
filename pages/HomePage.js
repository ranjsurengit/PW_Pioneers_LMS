
export class HomePage 
{
    constructor(page)
    {
        this.page = page;
    }

    getWelcomeMessage(email) 
    {
        return this.page.getByText(`Welcome ${email}`,{ exact: true });
    }
}
