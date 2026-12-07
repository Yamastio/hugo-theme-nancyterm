const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = {};
require('../static/js/shell.js');
const {parse, create, suggest} = window.NancyShell;
const data = {home: '/demo/', sections: [{name:'Posts',url:'/demo/posts/'},{name:'Security',url:'/demo/posts/security/'}], content:[{title:'Contact',url:'/demo/contact/'},{title:'About Me',url:'/demo/about/'},{title:'Shell Guide',url:'/demo/posts/security/guide/'}]};
test('quoted arguments, escapes and malformed input', () => {
    assert.deepEqual(parse('cat "About Me"'), ['cat','About Me']);
    assert.deepEqual(parse('cat About\\ Me'), ['cat','About Me']);
    assert.throws(() => parse('cat "About'), /Unclosed quote/);
    assert.throws(() => parse('echo test\\'), /Incomplete escape/);
    assert.deepEqual(parse('cat "About', true), ['cat','About']);
});
test('page names, root paths and deployment subdirectories', () => {
    const shell = create(data, '/demo/');
    for (const name of ['Contact','/contact','contact/','/demo/contact/']) assert.equal(shell.lookup(name)[0].url, '/demo/contact/');
    assert.equal(shell.lookup('About Me')[0].url, '/demo/about/');
});
test('relative paths and nested sections', () => {
    const shell = create(data, '/demo/posts/security/');
    assert.equal(shell.lookup('./guide')[0].title, 'Shell Guide');
    assert.equal(shell.lookup('..', true)[0].name, 'Posts');
    assert.equal(shell.resolve('../../..'), '/');
    assert.equal(shell.lookup('~/contact')[0].title, 'Contact');
});
test('completion follows the same path rules', () => {
    const shell = create(data, '/demo/posts/');
    assert.ok(shell.complete('cd','./se').includes('./security/'));
    assert.ok(shell.complete('cat','../con').includes('../contact'));
    assert.ok(shell.complete('cat','"').length === 0);
    assert.ok(shell.complete('cat','About').includes('About Me'));
    assert.ok(shell.complete('cd','/con').includes('/contact'));
    assert.deepEqual(shell.complete('ls','Contact'), []);
});
test('typo suggestions', () => {
    assert.equal(suggest('hlep',['help','cd','cat']), 'help');
    assert.equal(suggest('somethingelse',['help','cd']), undefined);
});
