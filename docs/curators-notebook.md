# Curator's Notebook

## Data Processing Steps
1. **Sanitization:** Remove phone numbers and sensitive info. (Note: Only names are kept).
2. **Regex Parsing:** Extract [Date, Time] - Sender: Message.
3. **Keyword Matching:** Look for 'OpenAI', 'Nvidia', 'Course', 'Link' to bucket messages into topics.

## Known Challenges
- **Media Omitted:** WhatsApp exports show '<Media omitted>'. We cannot recover these, so we will filter them out or replace them with a generic 'Shared an image' tag if context implies it.
- **Edited Messages:** The tag '<This message was edited>' will be cleaned from the display text for readability.
