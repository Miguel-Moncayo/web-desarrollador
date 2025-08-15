import { NextRequest, NextResponse } from 'next/server'
import portfolioData from '@/data/portfolio.json'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    
    let filteredPortfolio = portfolioData.portfolio

    // Filter by category if specified
    if (category && category !== 'all') {
      filteredPortfolio = filteredPortfolio.filter(
        (item) => item.category === category
      )
    }

    // Filter by featured status if specified
    if (featured === 'true') {
      filteredPortfolio = filteredPortfolio.filter(
        (item) => item.featured === true
      )
    }

    return NextResponse.json({
      success: true,
      data: filteredPortfolio,
      total: filteredPortfolio.length,
      categories: [...new Set(portfolioData.portfolio.map(item => item.category))],
      timestamp: new Date().toISOString(),
    })

  } catch (error) {
    console.error('Error fetching portfolio data:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch portfolio data' 
      },
      { status: 500 }
    )
  }
}