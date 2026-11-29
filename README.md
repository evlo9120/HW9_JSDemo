1. A list of the built-in objects and methods you used

    Date object & String obj/meth (Part i)

        -new Date()                
        -getMonth()
        -getDate()
        -getFullYear
        -String()
        padStart(2, "0")      adds leading zeros so month / day are 2-digit values

    Number object & number methods (Part ii & iii)

        -Number()              convert #->string 
       -Number.isNaN()         T if value NaN
        -Number.isInteger()    T if no dec.     
        -Number.parseFloat()   read float  elements of string   
        -toFixed(2)            rounds 2 dec. places           
        toLocalString("en-US")  adds comma to #'s

    Display (Browser DOM)
        -document.getElementById() fetchs html elements by ID

        -textContent            sets plain text inside an element (for date)

        -innerHTML              sets HTML inside elemnts (lists)


2. Your **GitHub Pages link**

   https://github.com/evlo9120/HW9_JSDemo.git  
   https://evlo9120.github.io/HW9_JSDemo/


4. Path to a screenshot file of the finished webpage

## ~/Downloads/files/Screenshot/screenshot.png

4. A short reflection of **4-5 sentences** that answers:
- What part was easiest?

## Setting up. Both becasue of starter code, and having already set up a few projects for this class.

- What part was hardest?

## most tedious part was all the string conversions, as well as knowing when to add 1 because one thing starts its count at 0, or having to ensure a value is outputted as a 2-digit output by starting single digit results with a 0.

- What did you learn about the `Date` object?

## How getMonth() starts count at 0, but how getDate()     starts count at 1, ending at 31. 

- What did you learn about the `Number` object?

## NaN is not equal to itself. NaN === NaN is false, so you can't test for it with ===. That's the reason Number.isNaN() exists.

- What did you learn about displaying results in

## Everything you insert is a string. Numbers get converted to text when joined with '+'.
