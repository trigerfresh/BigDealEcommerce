import { useEffect, useRef } from 'react'

const ShopByCategory = () => {
  const menuRef = useRef()

  useEffect(() => {
    const $ = window.$

    if (!$ || !$.fn.smartmenus || !menuRef.current) return

    const $menu = $(menuRef.current)

    // ✅ INIT only if not already initialized
    if (!$menu.data('smartmenus')) {
      $menu.smartmenus()
    }

    $('.sidebar-bar').on('click', function () {
      $menu.toggleClass('open')
    })

    // ✅ CLEANUP on unmount
    return () => {
      if ($menu.data('smartmenus')) {
        $menu.smartmenus('destroy')
      }

      $('.sidebar-bar').off('click')
    }
  }, [])

  return (
    <>
      <div
        className="category-right"
        style={{ position: 'relative', left: '-10%' }}
      >
        <div className="menu-block">
          <nav id="main-nav">
            <div className="toggle-nav">
              <i className="fa fa-bars sidebar-bar"></i>
            </div>
            <ul
              id="main-menu"
              ref={menuRef}
              className="sm pixelstrap sm-horizontal"
              data-smartmenus-id="17720764964479949"
            >
              <li>
                <div className="mobile-back text-right">
                  Back
                  <i className="fa fa-angle-right ps-2" aria-hidden="true"></i>
                </div>
              </li>
              {/* <!--HOME--> */}
              <li>
                <a
                  className="dark-menu-item has-submenu"
                  href="#"
                  id="sm-17720764964479949-1"
                  aria-haspopup="true"
                  aria-controls="sm-17720764964479949-2"
                  aria-expanded="false"
                >
                  Home<span className="sub-arrow"></span>
                </a>
                <ul
                  id="sm-17720764964479949-2"
                  role="group"
                  aria-hidden="true"
                  aria-labelledby="sm-17720764964479949-1"
                  aria-expanded="false"
                  className="sm-nowrap"
                  style={{
                    width: 'auto',
                    display: 'none',
                    top: 'auto',
                    left: 0,
                    marginLeft: 0,
                    marginTop: 0,
                    minWidth: '10em',
                    maxWidth: '20em',
                    fontFamily: "'PT Sans', sans-serif",
                  }}
                >
                  <li>
                    <a href="/">mega store 1</a>
                  </li>
                  <li>
                    <a href="/home_two">mega store 2</a>
                  </li>
                  <li>
                    <a href="/layout3">mega store 3</a>
                  </li>
                  <li>
                    <a href="/home_four">mega store 4</a>
                  </li>
                  {/* <li>
                    <a href="megastore.html">mega store 5</a>
                  </li> */}
                  <li>
                    <a href="/home_five">electronics</a>
                  </li>
                  <li>
                    <a href="/home_vegetables">vegetable</a>
                  </li>
                  <li>
                    <a href="/home_eight">furniture</a>
                  </li>
                  <li>
                    <a href="/home_nine">cosmetic</a>
                  </li>
                  <li>
                    <a href="/home_kids">kids</a>
                  </li>
                  <li>
                    <a href="/home_tools">tools</a>
                  </li>
                  <li>
                    <a href="/home_grocery">grocery</a>
                  </li>
                  <li>
                    <a href="/home_pets">pets</a>
                  </li>
                  <li>
                    <a href="/home_farming">farming</a>
                  </li>
                  <li>
                    <a href="/home_digital">digital marketplace</a>
                  </li>
                </ul>
                <span
                  className="scroll-up"
                  style={{
                    top: 'auto',
                    left: 0,
                    marginLeft: '4px',
                    width: '188px',
                    zIndex: 2,
                    marginTop: '-124px',
                    display: 'none',
                    visibility: 'hidden',
                  }}
                >
                  <span className="scroll-up-arrow"></span>
                </span>
                <span
                  className="scroll-down"
                  style={{
                    display: 'none',
                    top: 'auto',
                    left: 0,
                    marginLeft: '4px',
                    width: '188px',
                    zIndex: 2,
                    marginTop: '407px',
                    visibility: 'hidden',
                  }}
                >
                  <span className="scroll-down-arrow"></span>
                </span>
              </li>
              {/* <!--HOME-END-->
                                 <!--SHOP--> */}
              <li>
                <a
                  className="dark-menu-item has-submenu"
                  href="/contact"
                  id="sm-17720764964479949-3"
                  aria-haspopup="true"
                  aria-controls="sm-17720764964479949-4"
                  aria-expanded="false"
                >
                  Contact
                </a>
              </li>
              {/* <!--SHOP-END-->
                                 <!--product-meu start--> */}
              <li className="mega">
                <a
                  className="dark-menu-item has-submenu"
                  href="/about"
                  id="sm-17720764964479949-5"
                  aria-haspopup="true"
                  aria-controls="sm-17720764964479949-6"
                  aria-expanded="false"
                >
                  About
                </a>
              </li>

              <li className="mega">
                <a
                  className="dark-menu-item has-submenu"
                  href="/blogs"
                  id="sm-17720764964479949-5"
                  aria-haspopup="true"
                  aria-controls="sm-17720764964479949-6"
                  aria-expanded="false"
                >
                  Blogs
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}

export default ShopByCategory
