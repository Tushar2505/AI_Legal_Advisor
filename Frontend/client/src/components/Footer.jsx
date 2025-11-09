import { useState } from "react";
import { Scale, Shield, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Footer() {
  const [termsOpen, setTermsOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);

  return (
    <>
      <footer className="bg-card border-t mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Scale className="w-6 h-6 text-primary" />
                <span className="font-bold text-lg">AI Legal Advisor</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering citizens with AI-powered legal guidance and constitutional knowledge.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setTermsOpen(true)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2"
                  data-testid="button-terms-conditions"
                >
                  <FileText className="w-4 h-4" />
                  Terms & Conditions
                </button>
                <button
                  onClick={() => setSecurityOpen(true)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2"
                  data-testid="button-data-security"
                >
                  <Shield className="w-4 h-4" />
                  How We Secure Your Data
                </button>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <p className="text-sm text-muted-foreground">
                Government College of Engineering<br />
                Aurangabad, Chhatrapati Sambhajinagar
                <br/> Maharashtra 431005
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} AI Legal Advisor. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Terms & Conditions Modal */}
      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent className="max-w-2xl" data-testid="modal-terms">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Terms & Conditions
            </DialogTitle>
            <DialogDescription>
              Please read these terms carefully before using our service.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-96 pr-4">
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">1. Acceptance of Terms</h4>
                <p className="text-muted-foreground">
                  By accessing and using AI Legal Advisor, you accept and agree to be bound by the terms and provisions of this agreement.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">2. Use License</h4>
                <p className="text-muted-foreground">
                  Permission is granted to access and use AI Legal Advisor for personal, educational, and informational purposes only.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3. Disclaimer</h4>
                <p className="text-muted-foreground">
                  The information provided by AI Legal Advisor is for general informational purposes only and should not be considered as legal advice. Always consult with a qualified legal professional.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">4. User Responsibilities</h4>
                <p className="text-muted-foreground">
                  Users are responsible for maintaining the confidentiality of their account credentials and for all activities under their account.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">5. Limitations of Liability</h4>
                <p className="text-muted-foreground">
                  AI Legal Advisor shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">6. Intellectual Property</h4>
                <p className="text-muted-foreground">
                  All content, features, and functionality are owned by GECA and protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">7. Privacy Policy</h4>
                <p className="text-muted-foreground">
                  Your privacy is important to us. We collect and use your data in accordance with our privacy policy and applicable data protection laws.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">8. Modifications</h4>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">9. Termination</h4>
                <p className="text-muted-foreground">
                  We may terminate or suspend access to our service immediately, without prior notice, for any reason whatsoever, including breach of these Terms.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">10. Governing Law</h4>
                <p className="text-muted-foreground">
                  These terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
                </p>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Data Security Modal */}
      <Dialog open={securityOpen} onOpenChange={setSecurityOpen}>
        <DialogContent className="max-w-2xl" data-testid="modal-security">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              How We Secure Your Data
            </DialogTitle>
            <DialogDescription>
              Your security and privacy are our top priorities.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-96 pr-4">
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Encryption
                </h4>
                <p className="text-muted-foreground">
                  All data transmitted between your device and our servers is encrypted using industry-standard TLS/SSL protocols. Your passwords are hashed using bcrypt before storage.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Secure Authentication
                </h4>
                <p className="text-muted-foreground">
                  We implement JWT (JSON Web Tokens) for secure user authentication. Sessions are managed securely and expire automatically after a period of inactivity.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Data Storage
                </h4>
                <p className="text-muted-foreground">
                  User data is stored in secure MongoDB databases with access controls and regular backups. We follow the principle of data minimization, collecting only necessary information.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Access Control
                </h4>
                <p className="text-muted-foreground">
                  Strict access controls ensure that only authorized personnel can access user data. All access is logged and monitored for security purposes.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Regular Security Audits
                </h4>
                <p className="text-muted-foreground">
                  Our systems undergo regular security audits and vulnerability assessments to identify and address potential security risks.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Privacy Compliance
                </h4>
                <p className="text-muted-foreground">
                  We comply with applicable data protection regulations including the Information Technology Act, 2000 and its amendments. Your data will never be sold to third parties.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary" />
                  Incident Response
                </h4>
                <p className="text-muted-foreground">
                  In the unlikely event of a security breach, we have established protocols to quickly identify, contain, and resolve the issue, and will notify affected users promptly.
                </p>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
