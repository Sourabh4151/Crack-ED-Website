"""
Program and center mapping (aligned with frontend crmService).
Used for admin dropdown and auto-fill of center.
"""

# Fixed NoPaperForms cf_batch_name for all website lead submissions
CF_BATCH_NAME = 'Select Batch Name'
# Source page path -> short label for CRM attribution (e.g. /badhta-india-dekho -> BID Podcast)
SOURCE_PAGE_TO_LABEL = {
    '/': 'Home',
    '/about': 'About',
    '/programs': 'Programs',
    '/careers': 'Job Postings',
    '/badhta-india-dekho': 'BID Podcast',
    '/resources': 'Blogs',
    '/influencer': 'Influencer',
    '/refund-policy': 'Refund Policy',
    '/privacy-policy': 'Privacy Policy',
    '/terms-conditions': 'Terms & Conditions',
    '/contact-us': 'Contact Us',
}
# Prefix matches (path starts with key -> label); checked after exact match
SOURCE_PAGE_PREFIX_LABELS = [
    ('/careers/job/', 'Job'),
    ('/resources/blog/', 'Blog'),
]


def get_source_page_label(path):
    """Return short label for source-page attribution; fallback to path if no mapping."""
    if not path or not isinstance(path, str):
        return ''
    p = path.strip().split('?')[0].rstrip('/') or '/'
    if p in SOURCE_PAGE_TO_LABEL:
        return SOURCE_PAGE_TO_LABEL[p]
    for prefix, label in SOURCE_PAGE_PREFIX_LABELS:
        if p.startswith(prefix):
            return label
    return p  # unknown path: send as-is (e.g. /some-page)

# Keep in sync with frontend/src/services/crmService.js PROGRAM_TO_CF_PROGRAM_MAP (NoPaperForms cf_program / center label)
PROGRAM_TO_CENTER = {
    'Lenskart EyeTech Program - Clinical Technician': 'Lenskart - CT',
    'Lenskart EyeTech Program - Retail Sales Associate': 'Lenskart - RSA',
    'Udaan Program - Cashier / Teller': 'HDFC - Teller',
    'Udaan Program - Virtual Relationship Manager': 'HDFC - VRM',
    'Udaan Program - Relationship Manager': 'HDFC - RM',
    'Udaan Program - Business Loan Associate': 'HDFC - Business',
    'Piramal ProEdge Program - Relationship Manager': 'Piramal - RM',
    'Paytm Disha Program - Field Sales Executive': 'Paytm - FSE',
    'Aviva Nirmaan Program - Agency Sales Executive': 'Aviva - AS',
    'Aviva Nirmaan Program - Direct Sales Executive': 'Aviva - DS',
    'ABC Finishing School Program': 'Aditya Birla Capital Finishing School-ASM',
    'ABC Finishing School Program - Certified Health Insurance Manager': 'Aditya Birla Capital Finishing School-ASM',
    'Poonawalla FinPro Career Program - Sales Executive': 'Poonawalla - SE',
    'Poonawalla FinPro Career Program - Gold Assayer': 'Poonawalla - GA',
    'Finova VyaparaMitra Program - Relationship Officer': 'Finova - RO',
    'Hero Housing Finance Pragati Program - Relationship Manager': 'Hero Finance - RM',
    'Housing Finance Pragati Program - Relationship Manager': 'Hero Finance - RM',
    'Hero Housing Finance Pragati Program - Collection Officer': 'Hero Finance - CO',
    'Housing Finance Pragati Program - Collection Officer': 'Hero Finance - CO',
    'Hero Housing Finance Pragati Program - Credit and Operations Manager': 'Hero Finance - COM',
    'Housing Finance Pragati Program - Credit and Operations Manager': 'Hero Finance - COM',
    'Hero Housing Finance Pragati Program - Central Credit Manager': 'Hero Finance - CCM',
    'Housing Finance Pragati Program - Central Credit Manager': 'Hero Finance - CCM',
    'House of Founder Fellowship': 'House of Founder Fellowship',
    'House of Founders Fellowship': 'House of Founder Fellowship',
    'Rupyy AutoEdge Program - Business Manager': 'Rupyy-BM',
    'PGP - Banking Management': 'Bandhan Bank - AM',
    'PGP - Banking Management - Assistant Manager': 'Bandhan Bank - AM',
    'Bandhan Bank Aspiring Bank Champions Programme': 'Bandhan Bank - AM',
    'Bandhan Bank Aspiring Bank Champions Programme - Assistant Manager': 'Bandhan Bank - AM',
    'PGP - Relationship Management': 'Relationship Manager',
    'PGP - Relationship Management - Relationship Manager': 'Relationship Manager',
    'PGC - Banking Management': 'IndusInd',
    'PGC - Banking Management - Business Development Executive': 'IndusInd',
    'Mahindra Finance Prarambh Program - Business Executive': 'Mahindra - BE',
    'Postgraduate Program Relationship Management - Relationship Manager': 'Relationship Manager',
    'Postgraduate Program Banking Management - Assistant Manager': 'Bandhan Bank - AM',
    'Postgraduate Program Retail Banking - Relationship Officer': 'Axis - RO',
    'Postgraduate Certification Banking Management - Business Development Executive': 'IndusInd',
    'Mahindra Finance Prarambh Program - Business Executive (Vehicle Loan - Field Sales)': 'Mahindra - BE',
    'Yes Bank Rise Program': 'YESBANK-SO',
    'Yes Bank Rise Program - Sales Officer': 'YESBANK-SO',
    'GoldPro Career Program': 'FREECHARGE BY AXIS BANK-GLSM',
    'GoldPro Career Program - Gold Loan Sales Manager': 'FREECHARGE BY AXIS BANK-GLSM',
    'Talent Accelerator Program': 'KMPL-SO-DST',
    'Talent Accelerator Program - Sales Executive': 'KMPL-SO-DST',
    'Kotak Gold Excellence Program': 'Kotak Gold Excellence',
    'Kotak Gold Excellence Program - Gold Loan Relationship Officer': 'Kotak Gold Excellence',
    'Kotak Gold Excellence': 'Kotak Gold Excellence',
    'PGP - Retail Banking - Relationship Officer': 'Axis - RO',
    'Banking Sales Program - Sales Officer': 'Banking Sales',
    'Banking Sales Program - Business Development Executive': 'IndusInd',
    'Axis Bank Virtual Relationship Manager Program': 'Axis - VRM',
    'Axis Bank Virtual Relationship Manager Program - Virtual Relationship Manager': 'Axis - VRM',
    'Axis Bank Program': 'Axis - VRM',
    'Axis Bank Program - Virtual Relationship Manager': 'Axis - VRM',
    'Samriddhi Program - Field Executive': 'Axis-MRL',
    'EdTech Launchpad Program': 'EdTech Launchpad Program',
    'EdTech Launchpad Program - Academic Counsellor': 'EdTech Launchpad Program',
}

# For dropdown: (value, label) with empty option
PROGRAM_CHOICES = [('', '---------')] + [
    (name, name) for name in sorted(PROGRAM_TO_CENTER.keys())
]


def get_center_for_program(program):
    """Return cf_program / campus label for program name (internal, admin, NoPaperForms), or None if unknown."""
    if not program or not isinstance(program, str):
        return None
    return PROGRAM_TO_CENTER.get(program.strip())
