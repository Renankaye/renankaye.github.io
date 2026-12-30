const projects = [
    {
        title: "Ecoverde Homes Management System",
        images: [
            "img/eco_login.png"
        ]
    },
    {
        title: "Ecoverde Homes Cloud Storage",
        images: [
            "img/eco_cloud.png"
        ]
    },
    {
        title: "Ecoverde Homes Spin Wheel Game",
        images: [
            "img/eco_wheel.png"
        ]
    },
    {
        title: "Ecoverde Homes Website",
        images: [
        "img/eco_website.png"
        ]
    },
    {
        title: "Power Driven Construction",
        images: [
        "img/pd_login.png",
         "img/pd_1.png",
         "img/pd_2.png",
         "img/pd_3.png",
         "img/pd_4.png",
         "img/pd_5.png",
         "img/pd_6.png",
         "img/pd_7.png",
         "img/pd_8.png",
         "img/pd_9.png",
         "img/pd_10.png",
         "img/pd_11.png",
         "img/pd_12.png",
         "img/pd_13.png",
        ]
    },
    {
        title: "MMP Management System",
         images: [
         "img/mmp_1.png",
         "img/mmp_2.png",
         "img/mmp_3.png",
         "img/mmp_4.png",
         "img/mmp_5.png",
         "img/mmp_6.png",
        ]
    },
    {
        title: "The Pillar App",
        images: [
         "img/pillar_1.jpg",
         "img/pillar_2.jpg",
         "img/pillar_3.jpg",
         "img/pillar_4.jpg",
         "img/pillar_5.jpg",
         "img/pillar_6.jpg",
         "img/pillar_7.jpg",
         "img/pillar_8.jpg",
         "img/pillar_9.jpg",
         "img/pillar_10.jpg",
        ]
    }
];

let currentProject = 0;
let currentImage = 0;

const galleryElement = document.getElementById('projectGallery');

const galleryModal = bootstrap.Modal.getOrCreateInstance(galleryElement);

function openGallery(projectIndex) {

    if (!projects[projectIndex]) return;

    currentProject = projectIndex;
    currentImage = 0;

    document.getElementById('galleryTitle').textContent =
        projects[currentProject].title;

    renderGallery();

    galleryModal.show();
}

function renderGallery() {

    const images = projects[currentProject].images;

    document.getElementById('galleryMainImage').src =
        images[currentImage];

    document.getElementById('galleryCounter').textContent =
        `${currentImage + 1} / ${images.length}`;

    const thumbnails = document.getElementById('galleryThumbnails');

    thumbnails.innerHTML = '';

    images.forEach((image, index) => {

        const img = document.createElement('img');

        img.src = image;
        img.alt = `Screenshot ${index + 1}`;

        if (index === currentImage) {
            img.classList.add('active');
        }

        img.onclick = () => {
            currentImage = index;
            renderGallery();
        };

        thumbnails.appendChild(img);

    });
}

function changeImage(direction) {

    const images = projects[currentProject].images;

    currentImage =
        (currentImage + direction + images.length) % images.length;

    renderGallery();
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {

    if (!galleryElement.classList.contains('show')) return;

    if (e.key === 'ArrowRight') changeImage(1);

    if (e.key === 'ArrowLeft') changeImage(-1);

});