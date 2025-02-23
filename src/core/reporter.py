class ComplianceReporter:
    """Generates regulatory-ready reports"""
    
    TEMPLATES = {
        'iso27001': ISO27001Template,
        'soc2': SOC2Template,
        'gdpr': GDPRTemplate
    }
    
    def generate_report(self, findings: Dict, standard: str) -> File:
        """Produce compliance-ready documents"""
        template = self.TEMPLATES[standard]()
        return template.render(
            findings=findings,
            metadata=self._get_compliance_metadata()
        )