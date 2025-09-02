document.addEventListener('DOMContentLoaded', () => {
    const vocabData = {
        'Unit 1 - Free Time': {
            'dragDrop': {
                'sentence': 'Social media has become a real... in recent years, with everyone using it.',
                'correctWord': 'craze',
                'wordBank': ['fad', 'craze', 'social media']
            },
            'mysteryBox': ['fad', 'craze', 'social media', 'talking about free time and interests']
        },
        'Unit 2 - Adverbs': {
            'dragDrop': {
                'sentence': 'He... enjoys playing video games, so he spends a lot of time on it.',
                'correctWord': 'obviously',
                'wordBank': ['generally', 'obviously', 'sometimes']
            },
            'mysteryBox': ['generally', 'obviously']
        },
        'Unit 3 - Senses': {
            'dragDrop': {
                'sentence': 'The dog\'s sense of... is so strong that it can find hidden objects.',
                'correctWord': 'smell',
                'wordBank': ['hearing', 'sight', 'smell']
            },
            'mysteryBox': ['hearing', 'sight', 'smell', 'talking about likes and dislikes']
        },
        'Unit 4 - Food': {
            'dragDrop': {
                'sentence': 'The soup was so... that I had a second bowl.',
                'correctWord': 'delicious',
                'wordBank': ['delicious', 'disgusting', 'wonderful']
            },
            'mysteryBox': ['delicious', 'disgusting', 'wonderful', 'for and since', 'irregular verbs']
        },
        'Unit 5 - Geography': {
            'dragDrop': {
                'sentence': 'We walked down into the... to see the waterfall.',
                'correctWord': 'valley',
                'wordBank': ['valley', 'river', 'cave']
            },
            'mysteryBox': ['valley', 'river', 'cave', 'talking about preferences', 'set off']
        },
        'Unit 6 - Adventures': {
            'dragDrop': {
                'sentence': 'They decided to... on a trip to the mountains very early in the morning.',
                'correctWord': 'set off',
                'wordBank': ['set off', 'leave behind', 'stop off']
            },
            'mysteryBox': ['present perfect simple', 'present perfect continuous', 'sail around', 'climb up', 'dive off']
        },
        'Unit 7 - The Environment': {
            'dragDrop': {
                'sentence': 'Factory smoke can... the air we breathe.',
                'correctWord': 'pollute',
                'wordBank': ['pollute', 'damage', 'produce']
            },
            'mysteryBox': ['learning through english', 'the environment and consumerism', 'pollute', 'damage', 'produce']
        },
        'Unit 8 - Technology': {
            'dragDrop': {
                'sentence': 'Our new phone is very fast and has a really...',
                'correctWord': 'smooth',
                'wordBank': ['smooth', 'rough', 'heavy']
            },
            'mysteryBox': ['smooth', 'innovative', 'convenient']
        },
        'Unit 9 - Hobbies': {
            'dragDrop': {
                'sentence': 'My favorite hobby is...',
                'correctWord': 'reading',
                'wordBank': ['cooking', 'reading', 'painting']
            },
            'mysteryBox': ['collecting', 'drawing', 'gardening']
        },
        'Unit 10 - Emotions': {
            'dragDrop': {
                'sentence': 'I feel... when I get a bad grade on my test.',
                'correctWord': 'disappointed',
                'wordBank': ['happy', 'disappointed', 'excited']
            },
            'mysteryBox': ['frustrated', 'calm', 'anxious']
        },
        'Unit 11 - Travel': {
            'dragDrop': {
                'sentence': 'We are going to... around the world next year.',
                'correctWord': 'travel',
                'wordBank': ['stay', 'walk', 'travel']
            },
            'mysteryBox': ['journey', 'voyage', 'expedition']
        },
        'Unit 12 - Animals': {
            'dragDrop': {
                'sentence': 'Lions are known for their...',
                'correctWord': 'speed',
                'wordBank': ['speed', 'courage', 'strength']
            },
            'mysteryBox': ['fierce', 'gentle', 'wild']
        },
        'Unit 13 - Health': {
            'dragDrop': {
                'sentence': 'It is important to eat a...',
                'correctWord': 'balanced',
                'wordBank': ['unhealthy', 'balanced', 'junk']
            },
            'mysteryBox': ['exercise', 'diet', 'nutrition']
        },
        'Unit 14 - Music': {
            'dragDrop': {
                'sentence': 'The song has a great...',
                'correctWord': 'rhythm',
                'wordBank': ['tune', 'lyrics', 'rhythm']
            },
            'mysteryBox': ['melody', 'harmony', 'instrument']
        },
        'Unit 15 - Sports': {
            'dragDrop': {
                'sentence': 'To get stronger, you have to...',
                'correctWord': 'practice',
                'wordBank': ['rest', 'practice', 'sleep']
            },
            'mysteryBox': ['compete', 'train', 'athlete']
        },
        'Unit 16 - Fashion': {
            'dragDrop': {
                'sentence': 'Her new outfit is very...',
                'correctWord': 'stylish',
                'wordBank': ['outdated', 'stylish', 'ugly']
            },
            'mysteryBox': ['trendy', 'classic', 'casual']
        },
        'Unit 17 - School': {
            'dragDrop': {
                'sentence': 'I have to finish my...',
                'correctWord': 'homework',
                'wordBank': ['homework', 'lunch', 'nap']
            },
            'mysteryBox': ['assignment', 'project', 'lecture']
        },
        'Unit 18 - Jobs': {
            'dragDrop': {
                'sentence': 'A doctor\'s job is to...',
                'correctWord': 'treat',
                'wordBank': ['play', 'treat', 'sell']
            },
            'mysteryBox': ['career', 'profession', 'occupation']
        },
        'Unit 19 - Family': {
            'dragDrop': {
                'sentence': 'My sister is very...',
                'correctWord': 'caring',
                'wordBank': ['rude', 'caring', 'annoying']
            },
            'mysteryBox': ['supportive', 'loving', 'close-knit']
        },
        'Unit 20 - Shopping': {
            'dragDrop': {
                'sentence': 'I love to buy new...',
                'correctWord': 'clothes',
                'wordBank': ['food', 'clothes', 'books']
            },
            'mysteryBox': ['retail', 'purchase', 'bargain']
        }
    };

    const contentContainer = document.getElementById('contentContainer');
    const shuffleButton = document.getElementById('shuffleButton');

    function createContentCards() {
        contentContainer.innerHTML = '';
        const allTopics = Object.keys(vocabData);
        const shuffledTopics = shuffleArray(allTopics);

        shuffledTopics.forEach(topicKey => {
            const topicData = vocabData[topicKey];
            const card = document.createElement('div');
            card.classList.add('card');
            
            const activityTypes = ['dragDrop', 'mysteryBox'];
            const randomActivity = activityTypes[Math.floor(Math.random() * activityTypes.length)];

            let activityContent = '';
            if (randomActivity === 'dragDrop' && topicData.dragDrop) {
                const parts = topicData.dragDrop.sentence.split('...');
                const wordBank = shuffleArray(topicData.dragDrop.wordBank);
                activityContent = `
                    <div class="drag-drop-container">
                        <div class="sentence-container">
                            <span class="sentence-part">${parts[0]}</span>
                            <div class="drop-zone" data-correct-word="${topicData.dragDrop.correctWord}" draggable="false"></div>
                            <span class="sentence-part">${parts[1]}</span>
                        </div>
                        <div class="word-bank">
                            ${wordBank.map(word => `<div class="draggable-word" draggable="true">${word}</div>`).join('')}
                        </div>
                    </div>
                `;
            } else if (randomActivity === 'mysteryBox' && topicData.mysteryBox) {
                 const randomWord = topicData.mysteryBox[Math.floor(Math.random() * topicData.mysteryBox.length)];
                 activityContent = `
                    <div class="mystery-box-container">
                        <div class="mystery-box">Click Me!</div>
                        <span id="mysteryWord" style="display: none;">${randomWord}</span>
                        <textarea class="sentence-input" placeholder="Đặt câu với từ vựng..."></textarea>
                    </div>
                 `;
            }

            card.innerHTML = `
                <h2>${topicKey}</h2>
                ${activityContent}
            `;
            contentContainer.appendChild(card);
        });

        setupEventListeners();
    }

    function setupEventListeners() {
        const dropZones = document.querySelectorAll('.drop-zone');
        const draggableWords = document.querySelectorAll('.draggable-word');

        draggableWords.forEach(word => {
            word.addEventListener('dragstart', e => {
                e.dataTransfer.setData('text/plain', e.target.textContent);
            });
        });

        dropZones.forEach(zone => {
            zone.addEventListener('dragover', e => {
                e.preventDefault();
                zone.classList.add('hovered');
            });
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('hovered');
            });
            zone.addEventListener('drop', e => {
                e.preventDefault();
                zone.classList.remove('hovered');
                const droppedWord = e.dataTransfer.getData('text/plain');
                if (droppedWord === zone.dataset.correctWord) {
                    zone.textContent = droppedWord;
                    zone.style.backgroundColor = '#d4edda';
                    zone.style.borderColor = '#155724';
                } else {
                    zone.textContent = 'Sai!';
                    zone.style.backgroundColor = '#f8d7da';
                    zone.style.borderColor = '#721c24';
                }
            });
        });

        const mysteryBoxes = document.querySelectorAll('.mystery-box');
        mysteryBoxes.forEach(box => {
            box.addEventListener('click', () => {
                const mysteryWordElement = box.nextElementSibling;
                if (mysteryWordElement.style.display === 'none') {
                    mysteryWordElement.style.display = 'block';
                    box.textContent = 'Click to Hide';
                    box.classList.add('uncovered');
                } else {
                    mysteryWordElement.style.display = 'none';
                    box.textContent = 'Click Me!';
                    box.classList.remove('uncovered');
                }
            });
        });
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    shuffleButton.addEventListener('click', createContentCards);

    createContentCards();
});