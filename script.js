// ===== Мобильное меню (бургер) =====
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.main-nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('main-nav--active');
      burger.setAttribute('aria-expanded', isOpen);
    });
  }

  // Закрытие меню при клике на ссылку
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (!nav) return;
      nav.classList.remove('main-nav--active');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    });
  });
});

// ===== Подстановка ответов подбора в блок «Ваши ответы» =====
(function () {
  var params = new URLSearchParams(window.location.search);

  var labels = {
    size: { small: 'Маленький', medium: 'Средний', big: 'Большой' },
    character: { calm: 'Спокойный', sociable: 'Общительный', independent: 'Независимый' },
    housing: { apartment: 'Квартира', house: 'Дом', any: 'Неважно' },
    activity: { low: 'Низкий', medium: 'Средний', high: 'Высокий' }
  };

  var fields = {
    size: 'answerSize',
    character: 'answerCharacter',
    housing: 'answerHousing',
    activity: 'answerActivity'
  };

  Object.keys(fields).forEach(function (key) {
    var value = params.get(key);
    var element = document.getElementById(fields[key]);
    if (element && value && labels[key][value]) {
      element.textContent = labels[key][value];
    }
  });
})();

// ===== Подбор породы: подсветка выбранного варианта =====
document.querySelectorAll('.match-step').forEach(step => {
  const sync = () => {
    step.querySelectorAll('.match-option').forEach(option => {
      option.classList.toggle(
        'match-option--checked',
        option.querySelector('input').checked
      );
    });
  };
  step.addEventListener('change', sync);
  sync();
});

// ===== Подбор породы: формирование списка подходящих пород =====
(function () {
  var params = new URLSearchParams(window.location.search);
  if (!params.get('size')) return;

  var breeds = [
    { name: 'Пудель',    image: 'images/pudel.png',     size: 'small', character: 'sociable',    housing: 'apartment', activity: 'medium', text: 'Подходит по размеру, но требует регулярной активности.' },
    { name: 'Мейн-кун',  image: 'images/mein-kun.png',  size: 'big',   character: 'calm',        housing: 'apartment', activity: 'low',    text: 'Спокойный и дружелюбный, но крупнее выбранного размера.' },
    { name: 'Лабрадор',  image: 'images/labrador.png',  size: 'big',   character: 'sociable',    housing: 'any',       activity: 'high',   text: 'Общительный, но крупнее и активнее выбранного.' },
    { name: 'Доберман',  image: 'images/doberman.png',  size: 'big',   character: 'independent', housing: 'house',     activity: 'high',   text: 'Независимый характер, нужен дом и высокая активность.' },
    { name: 'Шпиц',      image: 'images/schpiz.png',    size: 'small', character: 'sociable',    housing: 'apartment', activity: 'medium', text: 'Компактный и общительный, подходит для квартиры.' },
    { name: 'Акита-ину', image: 'images/akita_inu.png', size: 'big',   character: 'calm',        housing: 'house',     activity: 'medium', text: 'Спокойная и преданная, лучше чувствует себя в доме.' }
  ];

  var tagLabels = {
    size: 'Подходящий размер',
    character: 'Подходящий характер',
    housing: 'Подходящие условия',
    activity: 'Подходящая активность'
  };

  breeds.forEach(function (breed) {
    breed.score = 0;
    breed.tag = '';
    ['size', 'character', 'housing', 'activity'].forEach(function (key) {
      if (breed[key] === params.get(key)) {
        breed.score++;
        if (!breed.tag) breed.tag = tagLabels[key];
      }
    });
  });

  var full = breeds.filter(function (breed) { return breed.score === 4; });
  var partial = breeds.filter(function (breed) { return breed.score > 0; })
    .sort(function (a, b) { return b.score - a.score; });
  var list = full.length ? full : partial.slice(0, 3);

  var container = document.getElementById('resultList');
  if (!container) return;
  container.innerHTML = '';
  list.forEach(function (breed) {
    var col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-xl-4';
    col.innerHTML =
      '<article class="pet-card">' +
      '<img src="' + breed.image + '" alt="' + breed.name + '" class="pet-card__image" />' +
      '<div class="pet-card__body">' +
      '<span class="tag">' + breed.tag + '</span>' +
      '<h3 class="pet-card__name mt-2">' + breed.name + '</h3>' +
      '<p class="pet-card__text">' + breed.text + '</p>' +
      '<a href="catalog.html" class="result-link">Смотреть карточку &rarr;</a>' +
      '</div></article>';
    container.appendChild(col);
  });

  var hint = document.querySelector('.knowledge-hint');
  if (hint && full.length) {
    hint.querySelector('.knowledge-hint__title').textContent = 'Совпадения полные';
    hint.querySelector('.knowledge-hint__text').textContent = 'Породы соответствуют всем вашим ответам.';
  }
})();
