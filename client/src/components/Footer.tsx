export default function Footer() {
  return (
    <footer className="py-12 bg-accent/20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-medium mb-4">QE</h3>
            <p className="text-sm text-muted-foreground">
              Connecting hearts beyond borders
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wide">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Email: contact@qe-gifts.com</p>
              <p>Phone: +82 2-1234-5678</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wide">Legal</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-wide">Company Info</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Business Name: QE</p>
              <p>Privacy Officer: 이가언</p>
              <p>Address: 성북구 정릉로 77</p>
              <p>국민대학교 경영관</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 QE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
