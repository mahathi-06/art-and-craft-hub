// Art & Craft Hub - data.js

const craftIdeas = {
        origami: [
            {
                id: 'o1',
                name: 'Paper Crane',
                img: 'assets/img/crane.jpg.webp',
                desc: '',
                steps: [
                    'Start with a square paper, colored side up.',
                    'Fold diagonally both ways, then horizontally and vertically; unfold each time.',
                    'Collapse the paper into a square base (diamond shape with open flaps at the bottom).',
                    'Fold the lower edges of the top layer to the center crease (kite shape), then unfold.',
                    'Fold the top triangle down, crease, and unfold.',
                    'Lift the top layer at the bottom point and squash fold it upwards into a long diamond; flip and repeat on the other side.',
                    'Fold the lower edges of the top layer to the center again (kite shape); flip and repeat.',
                    'Fold the bottom points (legs) up as far as they go, crease, and unfold.',
                    'Inside reverse fold one leg up to form the neck, and the other for the tail; then inside reverse fold the tip of the neck to make the head.',
                    'Fold down the wings on both sides and gently pull them apart to inflate the body.'
                ],
                video: 'https://www.youtube.com/embed/GC_Szxdqh2Y'
            },
            {
                id: 'o3',
                name: 'Origami Heart',
                img: 'assets/img/heart.jpg',
                desc: '',
                steps: [
                    'Start with a square piece of paper, color side down.',
                    'Fold the paper in half from top to bottom, then unfold.',
                    'Fold the paper in half from left to right, then unfold.',
                    'Fold the top corner down to meet the center crease.',
                    'Fold the bottom corner up to meet the top edge.',
                    'Fold the left and right corners up to the center line, forming a house shape.',
                    'Flip the paper over.',
                    'Fold the top two side corners in slightly to round the top of the heart.',
                    'Fold the top two points down a little to further round the heart shape.',
                    'Press all the folds well. Flip it over—your origami heart is ready!'
                ],
                video: 'https://www.youtube.com/embed/Z-BIL6p1Te8'
            },
            {
                id: 'o4',
                name: 'Origami Fox Face',
                img: 'assets/img/fox.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Place the triangle with the flat side at the bottom.',
                    'Fold the left corner up to the top point.',
                    'Fold the right corner up to the top point.',
                    'You now have two ears.',
                    'Fold the bottom tip up a little to make the chin.',
                    'Flip the paper over.',
                    'Draw eyes and a nose on the face.',
                    'Your fox face is done.'
                ],
                video: 'https://www.youtube.com/embed/Z-BIL6p1Te8'
            },
            {
                id: 'o5',
                name: 'Origami Boat',
                img: 'assets/img/boat.jpg',
                desc: '',
                steps: [
                    'Start with a rectangular paper.',
                    'Fold in half from top to bottom.',
                    'Fold in half from side to side, then unfold.',
                    'Fold the top corners to the center line.',
                    'Fold the bottom flap up on one side, then flip and fold the other flap up.',
                    'Tuck the corners in to make a triangle.',
                    'Open the triangle to make a square.',
                    'Fold the bottom corners up to the top.',
                    'Open again to make a square.',
                    'Pull the sides out gently to form the boat.'
                ],
                video: 'https://www.youtube.com/embed/3N7EUi3-PG8'
            },
            {
                id: 'o6',
                name: 'Origami Tulip',
                img: 'assets/img/tulip.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side up.',
                    'Fold in half diagonally both ways, then unfold.',
                    'Fold the top and bottom corners to the center.',
                    'Fold the left and right corners to the center.',
                    'Fold in half to make a triangle.',
                    'Fold the left and right corners up to the top point.',
                    'Open the bottom and blow gently to inflate.',
                    'Pinch the top to shape the petals.',
                    'Make a stem from green paper if you like.',
                    'Your tulip is ready.'
                ],
                video: 'https://www.youtube.com/embed/pOq1ZI0dqg4'
            },
            {
                id: 'o7',
                name: 'Origami Frog',
                img: 'assets/img/frog.jpeg',
                desc: '',
                steps: [
                    'Start with a rectangular paper.',
                    'Fold in half, then unfold.',
                    'Fold the top corners to the center to make a triangle.',
                    'Fold the top down along the base of the triangles.',
                    'Fold the sides in to meet at the center.',
                    'Fold the bottom up to the top.',
                    'Fold the bottom corners out to make the legs.',
                    'Fold the bottom edge up to make the back legs.',
                    'Fold the frog in half, legs outside.',
                    'Press the back and let go to make it jump.'
                ],
                video: 'https://www.youtube.com/embed/Vlb2udqPx-M'
            },
            {
                id: 'o8',
                name: 'Origami Star',
                img: 'assets/img/star.jpg',
                desc: '',
                steps: [
                    'Cut a long strip of paper.',
                    'Tie a loose knot at one end and flatten it.',
                    'Wrap the short end around the knot.',
                    'Start wrapping the long end around the shape.',
                    'Keep wrapping until you reach the end.',
                    'Tuck the last bit into the folds.',
                    'Pinch the edges to make the star points.',
                    'Go around all sides to shape the star.',
                    'Make sure all points are sharp.',
                    'Your lucky star is ready.'
                ],
                video: 'https://www.youtube.com/embed/ht5ti_yoZcs'
            },
            {
                id: 'o9',
                name: 'Origami Cat Face',
                img: 'assets/img/catface.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Fold the left and right corners up to the top point to make ears.',
                    'Fold the bottom tip up a little for the chin.',
                    'Flip the paper over.',
                    'Draw eyes, nose, and whiskers.',
                    'Add any other details you like.',
                    'Press all folds well.',
                    'Your cat face is ready.',
                    'Show your friends!'
                ],
                video: 'https://www.youtube.com/embed/lLmtLKVMoAs'
            },
            {
                id: 'o10',
                name: 'Origami Dog Face',
                img: 'assets/img/dogface.jpg',
                desc: '',
                steps: [
                    'Start with a square paper, color side down.',
                    'Fold in half diagonally to make a triangle.',
                    'Fold the left and right corners down to make ears.',
                    'Fold the bottom tip up a little for the chin.',
                    'Flip the paper over.',
                    'Draw two eyes.',
                    'Draw a nose and a mouth.',
                    'Add spots or patterns if you like.',
                    'Press all folds well.',
                    'Your dog face is ready.'
                ],
                video: 'https://www.youtube.com/embed/lHu3K-ZuOFs'
            }
        ],
        quilling: [
            {
                id: 'q1',
                name: 'Quilled Flower',
                img: 'assets/img/quilled_flower.jpg',
                desc: '',
                steps: [
                    'Take 6 strips of quilling paper for petals and 1 for the center.',
                    'Roll each strip into a coil using a quilling tool.',
                    'Let the coil loosen a bit, then glue the end.',
                    'Pinch one side of each petal coil to make a teardrop shape.',
                    'Make all 6 petals this way.',
                    'Roll the center strip into a tight coil and glue.',
                    'Arrange the 6 petals around the center coil.',
                    'Glue all petals to the center.',
                    'Let the flower dry.',
                    'Use your flower for decoration.'
                ],
                video: 'https://www.youtube.com/embed/ghCYwhLSBx4'
            },
            {
                id: 'q2',
                name: 'Quilled Butterfly',
                img: 'assets/img/quilled_butterfly3.jpg',
                desc: '',
                steps: [
                    'Take 4 strips for wings, 1 for the body, and 1 for the head.',
                    'Roll 2 strips into loose coils and pinch both ends for top wings.',
                    'Roll 2 strips into loose coils and pinch one end for bottom wings.',
                    'Roll 1 strip into a tight coil for the head.',
                    'Roll 1 strip into a tight coil for the body.',
                    'Glue the wings together in a butterfly shape.',
                    'Glue the body and head to the wings.',
                    'Cut two small strips for antennae and curl them.',
                    'Glue the antennae to the head.',
                    'Let everything dry.'
                ],
                video: 'https://www.youtube.com/embed/rXgusBO0gz0'
            },
            {
                id: 'q3',
                name: 'Quilled Heart',
                img: 'assets/img/quilled_heart.jpg',
                desc: '',
                steps: [
                    'Take two strips of quilling paper.',
                    'Roll each strip into a loose coil.',
                    'Pinch one side of each coil to make a teardrop shape.',
                    'Pinch the other side to make a heart shape.',
                    'Glue the two shapes together at the point.',
                    'Add a small tight coil in the center if you want.',
                    'Let the glue dry.',
                    'Press gently to keep the shape.',
                    'Your quilled heart is ready.',
                    'Use it for cards or gifts.'
                ],
                video: 'https://www.youtube.com/embed/6QGg5gkK8iA'
            },
            { id: 'q4', name: 'Quilled Snowflake', img: 'assets/img/snowflake.jpg', desc: '', steps: ['Take 6 strips.','Roll into coils.','Pinch both ends.','Arrange in a circle.','Glue together.','Add detail coils.','Let dry.','Press gently.','Snowflake ready.','Hang as decoration.'], video: 'https://www.youtube.com/embed/1pA3kK1Z6g8' },
            { id: 'q5', name: 'Quilled Leaf', img: 'assets/img/leaf.jpg', desc: '', steps: ['Take green strip.','Roll into coil.','Pinch both ends.','Make several marquises.','Arrange in a line.','Glue together.','Let dry.','Add brown branch.','Press gently.','Leaf branch ready.'], video: 'https://www.youtube.com/embed/0vQy1qkG5jA' },
            { id: 'q6', name: 'Quilled Bird', img: 'assets/img/bird.jpg', desc: '', steps: ['Roll body coil.','Roll head coil.','Make wing marquises.','Make tail marquises.','Glue head to body.','Glue wings.','Glue tail.','Add beak.','Let dry.','Bird ready.'], video: 'https://www.youtube.com/embed/2QZgkzGQ2rA' },
            { id: 'q7', name: 'Quilled Peacock Feather', img: 'assets/img/feather.jpg', desc: '', steps: ['Roll blue eye coil.','Roll green/yellow coils.','Pinch into teardrops.','Arrange around eye.','Glue together.','Add more teardrops.','Let dry.','Press gently.','Feather ready.','Use for cards.'], video: 'https://www.youtube.com/embed/1QwQ1QkQ1Qk' },
            { id: 'q8', name: 'Quilled Greeting Card', img: 'assets/img/greetingcard.jpg', desc: '', steps: ['Take blank card.','Make small shapes.','Arrange on card.','Glue in place.','Add message.','Decorate more.','Let dry.','Press gently.','Card ready.','Write inside.'], video: 'https://www.youtube.com/embed/1pA3kK1Z6g8' },
            { id: 'q9', name: 'Quilled Christmas Tree', img: 'assets/img/tree.jpg', desc: '', steps: ['Make green marquises.','Arrange in triangle.','Glue together.','Add ornament coils.','Make brown trunk.','Glue trunk.','Add star.','Let dry.','Tree ready.','Use for gifts.'], video: 'https://www.youtube.com/embed/1pA3kK1Z6g8' },
            { id: 'q10', name: 'Quilled Star', img: 'assets/img/star.jpg', desc: '', steps: ['Take 5 strips.','Roll into coils.','Pinch one end.','Arrange in star.','Glue points.','Add center coil.','Let dry.','Press gently.','Star ready.','Hang it.'], video: 'https://www.youtube.com/embed/1pA3kK1Z6g8' }
        ],
        clay: [
            {
                id: 'c1',
                name: 'Clay Elephant',
                img: 'assets/img/clay_elephant.jpg',
                desc: '',
                steps: [
                    'Take a big piece of clay for the body.',
                    'Roll it into a ball.',
                    'Make a smaller ball for the head.',
                    'Shape a long piece for the trunk.',
                    'Make two flat pieces for the ears.',
                    'Make four small rolls for the legs.',
                    'Attach the head to the body.',
                    'Attach the trunk and ears to the head.',
                    'Attach the legs to the body.',
                    'Let dry and paint if you want.'
                ],
                video: 'https://www.youtube.com/embed/0QZkYQ4hQ2w'
            },
            { id: 'c2', name: 'Clay Turtle', img: 'assets/img/turtle.jpg', desc: '', steps: ['Make shell ball.','Make head ball.','Make four legs.','Make tiny tail.','Attach head.','Attach legs.','Attach tail.','Add eyes.','Add shell lines.','Let dry.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' },
            { id: 'c3', name: 'Clay Rose', img: 'assets/img/rose.jpg.png', desc: '', steps: ['Make petal pieces.','Roll into balls.','Flatten each.','Make center cone.','Wrap petal around.','Add more petals.','Keep adding.','Make stem.','Make leaves.','Let dry.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' },
            { id: 'c4', name: 'Clay Cupcake', img: 'assets/img/cupcake.jpg', desc: '', steps: ['Roll cylinder base.','Make frosting ball.','Place frosting on base.','Make sprinkles.','Make cherry.','Add sprinkles and cherry.','Add liner lines.','Make bottom circle.','Attach bottom.','Let dry.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' }
        ],
        diy: [
            {
                id: 'd1',
                name: 'Wall Hanging',
                img: 'assets/img/wall_hanging.jpg',
                desc: '',
                steps: [
                    'Gather yarn, a stick, and some beads.',
                    'Cut yarn into 10 or more equal pieces.',
                    'Tie each piece of yarn to the stick.',
                    'Add beads to the yarn as you like.',
                    'Make knots to keep beads in place.',
                    'Arrange the yarn pieces evenly.',
                    'Trim the bottom for a neat look.',
                    'Tie a piece of yarn at both ends of the stick for hanging.',
                    'Hang your wall hanging on a hook.',
                    'Adjust the yarn and beads as needed.'
                ],
                video: 'https://www.youtube.com/embed/1bqj2T4QG7k'
            },
            { id: 'd2', name: 'Paper Lantern', img: 'assets/img/paper_lantern.jpg', desc: '', steps: ['Take colored paper.','Draw cut lines.','Cut along lines.','Unfold paper.','Roll into cylinder.','Open the slits.','Cut handle strip.','Tape handle.','Decorate.','Hang lantern.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' },
            { id: 'd3', name: 'Yarn Dreamcatcher', img: 'assets/img/yarn_dreamcatcher.jpg', desc: '', steps: ['Wrap hoop with yarn.','Tie knot.','Weave yarn inside.','Make web pattern.','Tie knots.','Add beads.','Attach feathers.','Tie hanging loop.','Adjust decorations.','Hang dreamcatcher.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' },
            { id: 'd4', name: 'Button Photo Frame', img: 'assets/img/button_photo_frame.jpg', desc: '', steps: ['Take plain frame.','Sort buttons.','Glue large buttons to corners.','Glue medium buttons to sides.','Fill gaps with small buttons.','Let dry.','Insert photo.','Check buttons secure.','Display frame.','Show friends.'], video: 'https://www.youtube.com/embed/GC_Szxdqh2Y' }
        ]
    };

