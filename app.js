// 模拟数据
const campusData = {
    'campus-1': {
        name: '东校区',
        canteens: {
            'canteen-1': {
                name: '第一饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['麻辣香锅', '重庆小面', '煲仔饭', '自选菜']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['石锅拌饭', '兰州拉面', '沙县小吃', '麻辣烫']
                    }
                }
            },
            'canteen-2': {
                name: '第二饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['烧腊饭', '桂林米粉', '饺子馆', '肠粉']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['韩式料理', '日式拉面', '西餐厅', '咖啡厅']
                    }
                }
            }
        }
    },
    'campus-2': {
        name: '南校区',
        canteens: {
            'canteen-3': {
                name: '南苑饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['粤式烧腊', '潮汕美食', '客家菜', '炖品']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['川菜馆', '湘菜馆', '西北风味', '清真餐厅']
                    }
                }
            }
        }
    },
    'campus-3': {
        name: '北校区',
        canteens: {
            'canteen-4': {
                name: '学一饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['麻辣香锅', '石锅拌饭', '自选菜', '饺子馆']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['烧腊饭', '桂林米粉', '兰州拉面', '沙县小吃']
                    }
                }
            }
        }
    },
    'campus-4': {
        name: '珠海校区',
        canteens: {
            'canteen-5': {
                name: '荔园饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['麻辣香锅', '重庆小面', '煲仔饭', '自选菜']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['石锅拌饭', '兰州拉面', '沙县小吃', '麻辣烫']
                    }
                }
            },
            'canteen-6': {
                name: '榕园饭堂',
                floors: {
                    'floor-1': {
                        name: '一楼',
                        shops: ['烧腊饭', '桂林米粉', '饺子馆', '肠粉']
                    },
                    'floor-2': {
                        name: '二楼',
                        shops: ['韩式料理', '日式拉面', '西餐厅', '咖啡厅']
                    }
                }
            }
        }
    }
};

// 应用状态
let currentStep = 1;
let selectedCampus = null;
let selectedMode = 'canteen';
let selectedCanteen = null;
let selectedFloor = null;

// DOM元素
const steps = document.querySelectorAll('.step');
const progressSteps = document.querySelectorAll('.progress-step');
const campusOptions = document.querySelectorAll('#step-campus .option-card');
const modeButtons = document.querySelectorAll('.mode-btn');
const selectionOptions = document.getElementById('selection-options');
const selectionTitle = document.getElementById('selection-title');
const selectionDescription = document.getElementById('selection-description');
const modeDescription = document.getElementById('mode-description');

// 事件监听
document.getElementById('btn-campus-next').addEventListener('click', goToStep2);
document.getElementById('btn-mode-next').addEventListener('click', goToStep3);
document.getElementById('btn-mode-prev').addEventListener('click', goToStep1);
document.getElementById('btn-selection-next').addEventListener('click', goToStep4);
document.getElementById('btn-selection-prev').addEventListener('click', goToStep2);
document.getElementById('btn-result-again').addEventListener('click', goToStep4);
document.getElementById('btn-result-new').addEventListener('click', resetApp);

// 校区选择
campusOptions.forEach(option => {
    option.addEventListener('click', function() {
        campusOptions.forEach(opt => opt.classList.remove('selected'));
        this.classList.add('selected');
        selectedCampus = this.getAttribute('data-value');
    });
});

// 模式选择
modeButtons.forEach(button => {
    button.addEventListener('click', function() {
        modeButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        selectedMode = this.getAttribute('data-mode');
        updateModeDescription();
    });
});

// 更新模式描述
function updateModeDescription() {
    let description = '';
    switch(selectedMode) {
        case 'canteen':
            description = '随机推荐选定校区任一饭堂的美食';
            break;
        case 'floor':
            description = '选择饭堂后随机推荐该饭堂特定楼层的美食';
            break;
        case 'shop':
            description = '选择楼层后随机推荐该楼层特定店铺的美食';
            break;
        case 'custom':
            description = '直接输入您想尝试的美食或店铺';
            break;
    }
    modeDescription.innerHTML = `<p>${description}</p>`;
}

// 步骤导航函数
function goToStep1() {
    changeStep(1);
}

function goToStep2() {
    if (!selectedCampus) {
        alert('请先选择校区');
        return;
    }
    changeStep(2);
}

function goToStep3() {
    changeStep(3);
    updateSelectionStep();
}

function goToStep4() {
    if (selectedMode !== 'custom' && !validateSelection()) {
        return;
    }
    changeStep(4);
    generateResult();
}

function changeStep(step) {
    // 隐藏所有步骤
    steps.forEach(s => s.classList.remove('active'));
    
    // 显示当前步骤
    document.getElementById(`step-${getStepName(step)}`).classList.add('active');
    
    // 更新进度条
    progressSteps.forEach((s, index) => {
        s.classList.remove('active', 'completed');
        if (index + 1 < step) {
            s.classList.add('completed');
        } else if (index + 1 === step) {
            s.classList.add('active');
        }
    });
    
    currentStep = step;
}

function getStepName(step) {
    switch(step) {
        case 1: return 'campus';
        case 2: return 'mode';
        case 3: return 'selection';
        case 4: return 'result';
        default: return 'campus';
    }
}

function updateSelectionStep() {
    selectionOptions.innerHTML = '';
    
    switch(selectedMode) {
        case 'canteen':
            selectionTitle.textContent = '选择饭堂';
            selectionDescription.textContent = '请选择您想探索的饭堂';
            renderCanteenOptions();
            break;
        case 'floor':
            selectionTitle.textContent = '选择饭堂';
            selectionDescription.textContent = '请先选择饭堂';
            renderCanteenOptions();
            break;
        case 'shop':
            selectionTitle.textContent = '选择饭堂';
            selectionDescription.textContent = '请先选择饭堂';
            renderCanteenOptions();
            break;
        case 'custom':
            selectionTitle.textContent = '输入美食';
            selectionDescription.textContent = '请输入您想尝试的美食或店铺';
            renderCustomInput();
            break;
    }
}

function renderCanteenOptions() {
    const campus = campusData[selectedCampus];
    
    for (const [id, canteen] of Object.entries(campus.canteens)) {
        const option = document.createElement('div');
        option.className = 'option-card';
        option.setAttribute('data-value', id);
        option.innerHTML = `
            <h3>${canteen.name}</h3>
            <p>包含${Object.keys(canteen.floors).length}个楼层</p>
        `;
        
        option.addEventListener('click', function() {
            if (selectedMode === 'canteen') {
                document.querySelectorAll('#selection-options .option-card').forEach(opt => {
                    opt.classList.remove('selected');
                });
                this.classList.add('selected');
                selectedCanteen = this.getAttribute('data-value');
            } else if (selectedMode === 'floor') {
                selectedCanteen = this.getAttribute('data-value');
                renderFloorOptions();
            } else if (selectedMode === 'shop') {
                selectedCanteen = this.getAttribute('data-value');
                renderFloorOptions();
            }
        });
        
        selectionOptions.appendChild(option);
    }
}

function renderFloorOptions() {
    selectionTitle.textContent = '选择楼层';
    selectionDescription.textContent = '请选择楼层';
    selectionOptions.innerHTML = '';
    
    const campus = campusData[selectedCampus];
    const canteen = campus.canteens[selectedCanteen];
    
    for (const [id, floor] of Object.entries(canteen.floors)) {
        const option = document.createElement('div');
        option.className = 'option-card';
        option.setAttribute('data-value', id);
        option.innerHTML = `
            <h3>${floor.name}</h3>
            <p>包含${floor.shops.length}家店铺</p>
        `;
        
        option.addEventListener('click', function() {
            if (selectedMode === 'floor') {
                document.querySelectorAll('#selection-options .option-card').forEach(opt => {
                    opt.classList.remove('selected');
                });
                this.classList.add('selected');
                selectedFloor = this.getAttribute('data-value');
            } else if (selectedMode === 'shop') {
                selectedFloor = this.getAttribute('data-value');
                renderShopOptions();
            }
        });
        
        selectionOptions.appendChild(option);
    }
    
    // 添加返回按钮
    const backOption = document.createElement('div');
    backOption.className = 'option-card';
    backOption.innerHTML = `
        <h3>返回</h3>
        <p>返回饭堂选择</p>
    `;
    backOption.addEventListener('click', function() {
        updateSelectionStep();
    });
    selectionOptions.appendChild(backOption);
}

function renderShopOptions() {
    selectionTitle.textContent = '选择店铺';
    selectionDescription.textContent = '请选择店铺';
    selectionOptions.innerHTML = '';
    
    const campus = campusData[selectedCampus];
    const canteen = campus.canteens[selectedCanteen];
    const floor = canteen.floors[selectedFloor];
    
    floor.shops.forEach(shop => {
        const option = document.createElement('div');
        option.className = 'option-card';
        option.setAttribute('data-value', shop);
        option.innerHTML = `
            <h3>${shop}</h3>
        `;
        
        option.addEventListener('click', function() {
            document.querySelectorAll('#selection-options .option-card').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
        });
        
        selectionOptions.appendChild(option);
    });
    
    // 添加返回按钮
    const backOption = document.createElement('div');
    backOption.className = 'option-card';
    backOption.innerHTML = `
        <h3>返回</h3>
        <p>返回楼层选择</p>
    `;
    backOption.addEventListener('click', function() {
        renderFloorOptions();
    });
    selectionOptions.appendChild(backOption);
}

function renderCustomInput() {
    selectionOptions.innerHTML = `
        <div class="input-group">
            <label for="custom-input">输入美食或店铺名称</label>
            <input type="text" id="custom-input" placeholder="例如：麻辣香锅、第一饭堂二楼">
        </div>
    `;
}

function validateSelection() {
    if (selectedMode === 'canteen' && !selectedCanteen) {
        alert('请选择饭堂');
        return false;
    }
    if (selectedMode === 'floor' && !selectedFloor) {
        alert('请选择楼层');
        return false;
    }
    if (selectedMode === 'shop') {
        const selectedShop = document.querySelector('#selection-options .option-card.selected');
        if (!selectedShop) {
            alert('请选择店铺');
            return false;
        }
    }
    return true;
}

function generateResult() {
    const resultFood = document.getElementById('result-food');
    const resultLocation = document.getElementById('result-location');
    const resultDescription = document.getElementById('result-description');
    const resultImage = document.getElementById('result-image');
    
    let food, location, description, imageText;
    
    if (selectedMode === 'custom') {
        const customInput = document.getElementById('custom-input');
        food = customInput.value || '未知美食';
        location = '自定义选择';
        description = '希望您享受这顿美食！';
        imageText = '🎁 神秘美食';
    } else {
        const campus = campusData[selectedCampus];
        const canteen = campus.canteens[selectedCanteen];
        
        if (selectedMode === 'canteen') {
            const floors = Object.values(canteen.floors);
            const randomFloor = floors[Math.floor(Math.random() * floors.length)];
            const randomShop = randomFloor.shops[Math.floor(Math.random() * randomFloor.shops.length)];
            
            food = randomShop;
            location = `${campus.name} ${canteen.name} ${randomFloor.name}`;
        } else if (selectedMode === 'floor') {
            const floor = canteen.floors[selectedFloor];
            const randomShop = floor.shops[Math.floor(Math.random() * floor.shops.length)];
            
            food = randomShop;
            location = `${campus.name} ${canteen.name} ${floor.name}`;
        } else if (selectedMode === 'shop') {
            const selectedShop = document.querySelector('#selection-options .option-card.selected');
            food = selectedShop.getAttribute('data-value');
            const floor = canteen.floors[selectedFloor];
            location = `${campus.name} ${canteen.name} ${floor.name}`;
        }
        
        description = getFoodDescription(food);
        imageText = getFoodEmoji(food);
    }
    
    resultFood.textContent = food;
    resultLocation.textContent = `位于${location}`;
    resultDescription.textContent = description;
    resultImage.textContent = imageText;
}

function getFoodDescription(food) {
    const descriptions = {
        '麻辣香锅': '香辣可口，多种食材可选，是学生们的最爱',
        '重庆小面': '麻辣鲜香，面条劲道，地道的重庆风味',
        '煲仔饭': '米饭香脆，配料丰富，广式经典',
        '自选菜': '自由搭配，营养均衡，适合各种口味',
        '石锅拌饭': '韩式风味，食材丰富，热气腾腾',
        '兰州拉面': '面条筋道，汤头鲜美，西北特色',
        '沙县小吃': '经济实惠，种类多样，经典小吃',
        '麻辣烫': '自选食材，麻辣鲜香，冬日暖身佳品',
        '烧腊饭': '粤式风味，肉质鲜嫩，酱汁浓郁',
        '桂林米粉': '米粉爽滑，汤汁鲜美，广西特色',
        '饺子馆': '皮薄馅大，种类多样，北方经典',
        '肠粉': '滑嫩爽口，酱汁鲜美，广式早点',
        '韩式料理': '口味多样，精致美味，异国风情',
        '日式拉面': '汤底浓郁，配料丰富，日式经典',
        '西餐厅': '环境优雅，菜品精致，适合约会',
        '咖啡厅': '饮品多样，环境舒适，休闲好去处',
        '粤式烧腊': '肉质鲜嫩，皮脆肉香，广式经典',
        '潮汕美食': '鲜美清淡，注重原味，潮汕特色',
        '客家菜': '咸香浓郁，朴实美味，客家风味',
        '炖品': '滋补养生，汤鲜味美，营养丰富',
        '川菜馆': '麻辣鲜香，口味多样，四川特色',
        '湘菜馆': '香辣爽口，风味独特，湖南特色',
        '西北风味': '面食为主，口味浓郁，西北特色',
        '清真餐厅': '清真风味，干净卫生，特色美食'
    };
    
    return descriptions[food] || '美味可口，值得一试！';
}

function getFoodEmoji(food) {
    const emojis = {
        '麻辣香锅': '🌶️ 麻辣香锅',
        '重庆小面': '🍜 重庆小面',
        '煲仔饭': '🍲 煲仔饭',
        '自选菜': '🍽️ 自选菜',
        '石锅拌饭': '🥘 石锅拌饭',
        '兰州拉面': '🍜 兰州拉面',
        '沙县小吃': '🥟 沙县小吃',
        '麻辣烫': '🍢 麻辣烫',
        '烧腊饭': '🍖 烧腊饭',
        '桂林米粉': '🍜 桂林米粉',
        '饺子馆': '🥟 饺子馆',
        '肠粉': '🍤 肠粉',
        '韩式料理': '🥬 韩式料理',
        '日式拉面': '🍜 日式拉面',
        '西餐厅': '🍴 西餐厅',
        '咖啡厅': '☕ 咖啡厅',
        '粤式烧腊': '🍖 粤式烧腊',
        '潮汕美食': '🥘 潮汕美食',
        '客家菜': '🥬 客家菜',
        '炖品': '🍲 炖品',
        '川菜馆': '🌶️ 川菜馆',
        '湘菜馆': '🌶️ 湘菜馆',
        '西北风味': '🍜 西北风味',
        '清真餐厅': '🥩 清真餐厅'
    };
    
    return emojis[food] || '🎁 神秘美食';
}

function resetApp() {
    selectedCampus = null;
    selectedMode = 'canteen';
    selectedCanteen = null;
    selectedFloor = null;
    
    campusOptions.forEach(opt => opt.classList.remove('selected'));
    modeButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-mode') === 'canteen') {
            btn.classList.add('active');
        }
    });
    
    updateModeDescription();
    changeStep(1);
}

// 初始化
updateModeDescription();