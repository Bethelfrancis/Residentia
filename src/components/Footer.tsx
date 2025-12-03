import Button from "./ui/Button";

const Footer = () => {
    return (
        <div className="bg-green text-wheat py-10 px-12 max-[700px]:px-3 space-y-24">
            <div className="flex max-[1000px]:flex-col justify-between">
                <div>
                    <img 
                        src="/logos.png" 
                        alt="Residentia Logo" 
                        className="w-40 -mb-1" 
                    />

                    <p className="text-[19px] w-[80%] my-7">
                        Built to simplify management, security, and communication in residential estates and gated communities.
                    </p>

                    <Button 
                        bgColor="bg-lemon"
                        textColor="text-green"
                        text='Get the App'
                    />
                </div>


                <div className="w-[80%] max-[1000px]:w-full max-[1000px]:mt-16 flex flex-wrap justify-between">
                    <ul className="space-y-2.5 mb-7">
                        <li className="font-semibold text-lg mb-4">Product</li>
                        <li>Features</li>
                        <li>Pricing</li>
                        <li>How it Works</li>
                        <li>Mobile App</li>
                    </ul>

                    <ul className="space-y-2.5 mb-7">
                        <li className="font-semibold text-lg mb-4">Company</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Security Teams</li>
                        <li>Partners</li>
                    </ul>

                    <ul className="space-y-2.5 mb-7">
                        <li className="font-semibold text-lg mb-4">Solution</li>
                        <li>Estate Managers</li>
                        <li>Residents</li>
                        <li>Security Teams</li>
                        <li>Service Provider</li>
                    </ul>

                    <ul className="space-y-2.5 mb-7">
                        <li className="font-semibold text-lg mb-4">Support</li>
                        <li>FAQs</li>
                        <li>Help Center</li>
                        <li>Contact Support</li>
                    </ul>
                </div>
            </div>

            <div className="flex flex-wrap gap-5 justify-between">
                <p>
                    &copy; 2025 Residentia.  All rights reserved
                </p>

                <p>
                    Terms and Condition.  Privacy Policy
                </p>
            </div>
        </div>
    );
}
 
export default Footer;