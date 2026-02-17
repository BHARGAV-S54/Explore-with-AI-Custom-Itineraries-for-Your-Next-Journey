import streamlit as st
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Gemini
api_key = os.getenv("API_KEY")
if api_key:
    genai.configure(api_key=api_key)
else:
    st.warning("API_KEY not found. Please set it in your .env file or environment.")

def generate_itinerary(destination, days, nights, interests, extra_prefs):
    # Using the latest pro model for high-quality Python results
    model = genai.GenerativeModel('gemini-1.5-pro')
    
    prompt = f"""
    Act as an expert travel planner. Create a high-end itinerary for {destination}.
    Duration: {days} Days and {nights} Nights.
    Interests: {', '.join(interests)}
    Special Requirements: {extra_prefs}
    
    Format with Markdown, bolding key locations and using emojis for better readability.
    """
    
    response = model.generate_content(prompt)
    return response.text

# Streamlit UI
st.set_page_config(page_title="Sanchari AI", page_icon="🌍", layout="centered")

col1, col2 = st.columns([1, 4])
with col1:
    st.markdown("<h1 style='font-size: 72px; margin:0;'>🌍</h1>", unsafe_allow_html=True)
with col2:
    st.title("Sanchari")
    st.markdown("*Your AI-Powered Journey Specialist*")

st.markdown("---")
st.subheader("Explore with AI: Custom Itineraries")

with st.form("itinerary_builder"):
    dest = st.text_input("Destination", placeholder="e.g. Kyoto, Japan")
    
    c1, c2 = st.columns(2)
    with c1:
        d = st.number_input("Days", min_value=1, max_value=30, value=3)
    with c2:
        n = st.number_input("Nights", min_value=0, max_value=30, value=2)
        
    ints = st.multiselect("Your Interests", 
                         ["Culture", "Food", "Adventure", "Nature", "Relaxation", "Luxury"])
    
    prefs = st.text_area("Extra Preferences", placeholder="e.g. Budget friendly, vegetarian options...")
    
    submit_btn = st.form_submit_button("Generate Itinerary")

if submit_btn:
    if not dest:
        st.warning("Please enter a destination.")
    else:
        with st.spinner("Our AI is crafting your perfect journey..."):
            try:
                result = generate_itinerary(dest, d, n, ints, prefs)
                st.markdown("### Your Custom Plan")
                st.markdown(result)
                st.download_button("Download Itinerary", result, file_name=f"{dest}_itinerary.txt")
            except Exception as e:
                st.error(f"Error: {str(e)}")
