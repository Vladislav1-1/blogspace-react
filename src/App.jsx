import { postsData } from './data/mockData';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PostList from './components/features/PostList';
import './App.css';
import { slugify } from './utils/blogUtils'; 

function App() {

    console.group('Инициализация BlogSpace');
    console.log('Загрузка постов...');
    console.table(postsData);
    console.groupEnd();

    const urlParams = new URLSearchParams(window.location.search);
    const tagFilter = urlParams.get('tag');
    const searchQuery = urlParams.get('q');

    const filteredPosts = postsData.filter(post => {
        const matchesTag = tagFilter ? post.tags.some(t => slugify(t) === tagFilter.toLowerCase()) : true;
        const matchesSearch = searchQuery ? 
            (post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             post.content.toLowerCase().includes(searchQuery.toLowerCase())) : true;
        return matchesTag && matchesSearch;
    });

    return (
        <div className="app">
            <Header />

            <main className="main">
                <div className="main__container">
                    <section className="hero">
                        <div className="hero__overlay"></div>
                        <div className="hero__content">
                            <h2 className="hero__title">Content creation platform</h2>
                            <div className="hero__description-wrapper">
                              <p className="hero__description">
                                  Welcome to BlogSpace: a modern platform for authors and readers. Here, you can not only discover a boundless world of content but also become a creator. Use convenient tools to publish articles, attract an audience, and interact with people who share your interests. We provide a safe and comfortable environment for your development, so you can focus on what matters most, like content creation.
                              </p>
                            </div>
                            <button className="hero__btn btn">Start Reading ➜</button>
                        </div>
                    </section>

                    <section className="api-section">
                        <div className="api-section__container">
                            <h3 className="api-section__main-title">
                                {tagFilter ? `Filtered by #${tagFilter}` : searchQuery ? `Results for: ${searchQuery}` : 'Latest Posts:'}
                            </h3>
                            
                            {(tagFilter || searchQuery) && (
                                <div style={{ marginBottom: '30px' }}>
                                    <a href="/" className="btn">Reset all filters</a>
                                </div>
                            )}

                            <PostList posts={filteredPosts} />
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;